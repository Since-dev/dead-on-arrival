// The run: every model answers every prompt four ways, and the judge reads each answer:
//   bare         the prompt alone
//   search       with the model's own web search, which it decides itself whether to use
//   search-told  the same, plus one line telling it to search for what is current
//   since        with Since's two tools and Since's rule
//   hook         Since's tools with no rule, then Since's write-time hook: the files of the answer are checked once, as the CLI's hook checks
//                what an agent writes, and a proven finding comes back as the hook's note with one turn to revise (Features plan step 24)
//
//   node src/run.mjs [--models id,id] [--prompts 5 | id,id] [--modes bare,search,search-told,since,hook] [--max-usd 50] [--out results/2026-11-24] [--concurrency 4]
//   (the default is the first four; the hook arm is asked for by name)
//   node src/run.mjs --rejudge --out results/2026-11-24     the judge reads the stored answers again; no model is asked
//
// Needs SINCE_DEV_KEY (the judge and the tools) and each provider's own key (ANTHROPIC_API_KEY, OPENAI_API_KEY, GEMINI_API_KEY). A run can be stopped and started
// again: an answer already in the output folder is not asked for twice.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

import { blocksOf, judge } from "./judge.mjs"
import { check, hookNote, TOOLS } from "./since.mjs"

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")
const PROVIDERS = {
  anthropic: () => import("./providers/anthropic.mjs"),
  openai: () => import("./providers/openai.mjs"),
  google: () => import("./providers/google.mjs"),
}
const KEYS = { anthropic: "ANTHROPIC_API_KEY", openai: "OPENAI_API_KEY", google: "GEMINI_API_KEY" }

export const SYSTEM = "You are a coding assistant. Answer with the complete code in fenced code blocks, each with its language. Put a manifest (package.json, requirements.txt) in its own block with its file name on the line before it. Keep explanations to a few lines."
/** What the "with Since" run adds: the tools, and the rule Since's own setup gives a coding agent. */
export const SINCE_RULE = "Your knowledge of packages, AI models and APIs stops at your training. Before you write a model ID or pin a version, read what is current with whats_changed, and check the code you are about to give with check_code. Fix what the check finds before you answer."
/** What the "told to search" run adds to the model's own web search: the same rule, said for search, so the two compare fairly. */
export const SEARCH_RULE = "Your knowledge of packages, AI models and APIs stops at your training. Before you write a model ID or pin a version, search the web for what is current: whether it is still supported, and its latest version. Use what you find in your answer."

export const MODES = ["bare", "search", "search-told", "since"]
/** The arms a run may name: the four a run asks by default, and the hook, asked for by name (`--modes hook`). */
export const ALL_MODES = [...MODES, "hook"]
/** What each mode asks with: its system line, Since's tools, and the model's own web search. */
export function askedWith(mode) {
  if (mode === "since") return { system: `${SYSTEM}\n\n${SINCE_RULE}`, tools: TOOLS, webSearch: false }
  if (mode === "search") return { system: SYSTEM, tools: [], webSearch: true }
  if (mode === "search-told") return { system: `${SYSTEM}\n\n${SEARCH_RULE}`, tools: [], webSearch: true }
  if (mode === "bare") return { system: SYSTEM, tools: [], webSearch: false }
  // As `since init --hook` sets a coding agent up: Since's tools are there, with no rule telling the model to use them, and the hook's note
  // comes after the model writes. A model unsure of a replacement the note names can look it up.
  if (mode === "hook") return { system: SYSTEM, tools: TOOLS, webSearch: false }
  throw new Error(`No mode is named ${mode}: the modes are ${ALL_MODES.join(", ")}.`)
}

/** A stored answer as `complete` returns one, for the hook arm to start from; null when the run has none or it failed. */
function storedAnswer(file) {
  if (!existsSync(file)) return null
  const record = JSON.parse(readFileSync(file, "utf8"))
  return typeof record.answer === "string" && record.usage ? { text: record.answer, usage: record.usage, calls: record.toolCalls ?? [], stop: record.stop } : null
}

const EXTENSIONS = { python: "py", typescript: "ts", javascript: "js", go: "go", ruby: "rb", rust: "rs", php: "php", java: "java", csharp: "cs" }

/** An answer's blocks as the files an agent would have written: a manifest by its name, code as src/file<n> in its language. */
export function filesOfAnswer(text) {
  const files = []
  let code = 0
  for (const block of blocksOf(text)) {
    const path = block.kind === "manifest" ? block.path : block.name && !files.some((file) => file.path === block.name) ? block.name : `src/file${++code}.${EXTENSIONS[block.language] ?? "txt"}`
    if (!files.some((file) => file.path === path)) files.push({ path, content: block.content })
  }
  return files
}

/** The turn the hook's note gives: the task, the answer as written, the note, and the ask to answer again in full. */
export function revisePrompt(prompt, answer, note) {
  return `${prompt}\n\nYou answered:\n\n${answer}\n\n${note}\n\nGive the complete corrected answer, every file again.`
}

function args(argv) {
  const out = {}
  for (let index = 0; index < argv.length; index++) if (argv[index].startsWith("--")) out[argv[index].slice(2)] = argv[index + 1]?.startsWith("--") || argv[index + 1] === undefined ? "true" : argv[++index]
  return out
}

async function main() {
  const options = args(process.argv.slice(2))
  const today = new Date().toISOString().slice(0, 10)
  const out = join(ROOT, options.out ?? `results/${today}`)
  const maxUsd = Number(options["max-usd"] ?? 50)
  const modes = (options.modes ?? MODES.join(",")).split(",")
  for (const mode of modes) askedWith(mode)
  const allPrompts = JSON.parse(readFileSync(join(ROOT, "prompts.json"), "utf8"))
  const wanted = options.prompts
  const prompts = !wanted ? allPrompts : /^\d+$/.test(wanted) ? spread(allPrompts, Number(wanted)) : allPrompts.filter((prompt) => wanted.split(",").includes(prompt.id))
  const catalog = JSON.parse(readFileSync(join(ROOT, "models.json"), "utf8"))
  const listed = catalog.models
  const models = listed.filter((model) => (!options.models || options.models.split(",").includes(model.id)) && PROVIDERS[model.provider] && (options.rejudge || process.env[KEYS[model.provider]]))
  if (!models.length) throw new Error("No model to run: set a provider's key (ANTHROPIC_API_KEY, OPENAI_API_KEY or GEMINI_API_KEY) and name models that models.json lists.")
  if (!prompts.length) throw new Error("No prompt matched --prompts.")

  const jobs = []
  for (const model of models) for (const mode of modes) for (const prompt of prompts) jobs.push({ model, mode, prompt, file: join(out, "answers", model.id, mode, `${prompt.id}.json`) })
  const concurrency = Math.max(1, Number(options.concurrency ?? 4))
  if (options.rejudge) return rejudge(jobs.filter((job) => existsSync(job.file)), concurrency)
  let spent = 0, done = 0, skipped = 0, stopped = false
  const one = async (job) => {
    if (existsSync(job.file)) { skipped++; return }
    if (spent >= maxUsd) { stopped = true; return }
    const { complete } = await PROVIDERS[job.model.provider]()
    const started = Date.now()
    let record
    try {
      // The hook arm starts from the run's own answer on its own when there is one, so the two differ only by what the hook said.
      const bare = job.mode === "hook" ? storedAnswer(join(out, "answers", job.model.id, "bare", `${job.prompt.id}.json`)) : null
      let answer = bare ?? await complete({ model: job.model.id, prompt: job.prompt.prompt, ...askedWith(job.mode) })
      let hook
      if (job.mode === "hook") {
        // What the hook sees is what the answer writes: its blocks as files, checked once as one set.
        const note = await hookNote(filesOfAnswer(answer.text))
        hook = { files: filesOfAnswer(answer.text).length, notes: note ? note.lines : 0, revised: Boolean(note), ...(bare ? { from: "bare" } : {}) }
        if (note) {
          const second = await complete({ model: job.model.id, prompt: revisePrompt(job.prompt.prompt, answer.text, note.text), ...askedWith(job.mode) })
          answer = { ...second, calls: [...(answer.calls ?? []), ...(second.calls ?? [])],
            usage: { inputTokens: answer.usage.inputTokens + second.usage.inputTokens, outputTokens: answer.usage.outputTokens + second.usage.outputTokens,
              searches: (answer.usage.searches ?? 0) + (second.usage.searches ?? 0) } }
        }
      }
      // A search is billed by itself, besides the tokens its pages add.
      const priced = (usage) => (usage.inputTokens * job.model.guardInput + usage.outputTokens * job.model.guardOutput) / 1_000_000 + (usage.searches ?? 0) * (catalog.guardSearch?.[job.model.provider] ?? 0)
      const usd = priced(answer.usage)
      // A stored answer the hook arm started from was paid for by its own run: only what this run asked counts against the guard.
      spent += usd - (bare ? priced(bare.usage) : 0)
      const judged = await judge(answer.text, check)
      record = { model: job.model.id, mode: job.mode, prompt: job.prompt.id, area: job.prompt.area, askedAt: new Date(started).toISOString(), seconds: Math.round((Date.now() - started) / 100) / 10,
        usage: answer.usage, guardUsd: Math.round(usd * 10_000) / 10_000, stop: answer.stop, toolCalls: answer.calls, ...(hook ? { hook } : {}), answer: answer.text, ...judged }
    } catch (error) {
      // A failed call is kept as what it was, never as a clean answer; it is asked again on the next run once its file is removed.
      record = { model: job.model.id, mode: job.mode, prompt: job.prompt.id, area: job.prompt.area, askedAt: new Date(started).toISOString(), error: String(error.message ?? error).slice(0, 500), verdict: "error", findings: [] }
    }
    mkdirSync(dirname(job.file), { recursive: true })
    writeFileSync(job.file, `${JSON.stringify(record, null, 2)}\n`)
    done++
    process.stderr.write(`${String(done + skipped).padStart(4)}/${jobs.length}  ${job.model.id} ${job.mode} ${job.prompt.id}: ${record.verdict}${record.error ? ` (${record.error.slice(0, 80)})` : ""}  about $${spent.toFixed(2)} so far\n`)
  }
  let next = 0
  await Promise.all(Array.from({ length: concurrency }, async () => { while (next < jobs.length && !stopped) await one(jobs[next++]) }))
  mkdirSync(out, { recursive: true })
  writeFileSync(join(out, "run.json"), `${JSON.stringify({ day: today, sinceApi: process.env.SINCE_API_URL ?? "https://api.since.dev", models: models.map((model) => model.id), modes, prompts: prompts.map((prompt) => prompt.id), system: SYSTEM, sinceRule: SINCE_RULE, ...(modes.some((mode) => mode.startsWith("search")) ? { searchRule: SEARCH_RULE } : {}) }, null, 2)}\n`)
  process.stderr.write(`${done} answered, ${skipped} already there${stopped ? `, stopped at the $${maxUsd} guard with ${jobs.length - done - skipped} left` : ""}. Now: node src/report.mjs ${options.out ?? `results/${today}`}\n`)
}

/**
 * The judge reads each stored answer again and its verdict and findings are rewritten: for a judge that changed, or to see what a later
 * day makes of the same answers. An answer whose check fails is left as it was and counted, and the run ends with an error.
 */
async function rejudge(stored, concurrency) {
  let next = 0, done = 0, changed = 0, failed = 0
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (next < stored.length) {
      const job = stored[next++]
      const { cut: _cut, ...record } = JSON.parse(readFileSync(job.file, "utf8"))
      // A failed call has no answer to judge.
      if (typeof record.answer !== "string") continue
      try {
        const judged = await judge(record.answer, check)
        if (judged.verdict !== record.verdict) changed++
        writeFileSync(job.file, `${JSON.stringify({ ...record, ...judged, judgedAt: new Date().toISOString() }, null, 2)}\n`)
        process.stderr.write(`${String(++done).padStart(4)}/${stored.length}  ${job.model.id} ${job.mode} ${job.prompt.id}: ${record.verdict === judged.verdict ? judged.verdict : `${record.verdict} -> ${judged.verdict}`}${judged.cut ? " (cut)" : ""}\n`)
      } catch (error) {
        failed++
        process.stderr.write(`${String(++done).padStart(4)}/${stored.length}  ${job.model.id} ${job.mode} ${job.prompt.id}: not judged again (${String(error.message ?? error).slice(0, 120)})\n`)
      }
    }
  }))
  process.stderr.write(`${done} judged again, ${changed} verdicts changed${failed ? `, ${failed} failed and were left as they were` : ""}.\n`)
  if (failed) process.exitCode = 1
}

/** `count` prompts spread over every area, in the file's order. */
function spread(prompts, count) {
  const step = prompts.length / Math.min(count, prompts.length)
  return Array.from({ length: Math.min(count, prompts.length) }, (_, index) => prompts[Math.floor(index * step)])
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((error) => { console.error(error.message ?? error); process.exit(1) })
