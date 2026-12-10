# Notes on the run of 2026-12-10

- 2,160 answers, 0 errors, 59 of 60 judged in every row. `cloud-07` asks for Terraform, which the check does not read, so it is unjudged again. No answer was cut.
- This is the first published run since 2026-11-18. No run was published for 2026-11-24.
- Dead on arrival on its own rose for every model since 2026-11-18. Most of the rise is two model IDs whose end dates passed between the runs: `gemini-2.5-flash` (2026-12-01, behind 48 dead answers on their own) and `claude-sonnet-4-5-20250929` (2026-11-30, behind 46). Answers that named them were counted as ending within 90 days on 2026-11-18 and are dead now. The same answers would have been written either way; the day changed.
- With Since, three Gemini 3.8 Flash answers and one GPT-6 Luna answer are dead (on 2026-11-18, none). They name `gemini-2.5-flash`, `dall-e-3`, an ended Go line and an ended numpy line. Each answer's tool calls and findings are in the release.
- The code changed since the last run: the report counts repeat checks, guessed versions and moves to the line to write, and there is a hook arm (`--modes hook`). The hook arm runs only when named and is not part of this run.
