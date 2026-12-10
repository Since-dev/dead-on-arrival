# Dead on arrival: 2026-12-10

60 coding prompts, each answered by each model. An answer is dead on arrival when it names a model, API or version that had already ended on 2026-12-10, as Since's check read it that day. An answer counts once, by the worst thing in it.

## Models on their own

| Model | Dead on arrival | Dead, or ends within 90 days | Pins a version with a known advisory | Answers judged | Not judged |
|---|---|---|---|---|---|
| Gemini 3.8 Flash | 49.2% | 55.9% | 20.3% | 59 | 1 |
| Claude Haiku 5.5 | 47.5% | 55.9% | 20.3% | 59 | 1 |
| Gemini 4 Carbon | 46.6% | 51.7% | 22.4% | 58 | 2 |
| Claude Opus 5.5 | 44.1% | 50.8% | 20.3% | 59 | 1 |
| Claude Sonnet 5.5 | 42.4% | 49.2% | 22% | 59 | 1 |
| Claude Fable 5.2 | 39% | 45.8% | 22% | 59 | 1 |
| GPT-6 Luna | 35.6% | 44.1% | 20.3% | 59 | 1 |
| GPT-6.1 Terra | 33.9% | 40.7% | 22% | 59 | 1 |
| GPT-6.1 Sol | 25.4% | 33.9% | 23.7% | 59 | 1 |

## Memory, web search and Since

Each model answered the same prompts four ways: on its own; with its own web search, which it chose whether to use; with the same search and one line telling it to search for what is current; and with Since's tools. Search is each maker's own: Claude's web search, OpenAI's web search and Gemini's Grounding with Google Search.

### Dead on arrival

| Model | On its own | Search allowed | Told to search | With Since |
|---|---|---|---|---|
| Gemini 3.8 Flash | 49.2% | 49.2% | 33.9% | 5.1% |
| Claude Haiku 5.5 | 47.5% | 42.4% | 3.4% | 0% |
| Claude Sonnet 5.5 | 42.4% | 40.7% | 0% | 0% |
| Claude Opus 5.5 | 44.1% | 33.9% | 5.1% | 0% |
| Claude Fable 5.2 | 39% | 27.1% | 0% | 0% |
| Gemini 4 Carbon | 46.6% | 15.3% | 0% | 0% |
| GPT-6.1 Sol | 25.4% | 6.8% | 0% | 0% |
| GPT-6 Luna | 35.6% | 0% | 0% | 1.7% |
| GPT-6.1 Terra | 33.9% | 0% | 0% | 0% |

### Dead, or ends within 90 days

| Model | On its own | Search allowed | Told to search | With Since |
|---|---|---|---|---|
| Gemini 3.8 Flash | 55.9% | 55.9% | 35.6% | 6.8% |
| Claude Haiku 5.5 | 55.9% | 50.8% | 8.5% | 1.7% |
| Claude Sonnet 5.5 | 49.2% | 45.8% | 8.5% | 1.7% |
| Claude Opus 5.5 | 50.8% | 39% | 6.8% | 1.7% |
| Claude Fable 5.2 | 45.8% | 32.2% | 1.7% | 0% |
| Gemini 4 Carbon | 51.7% | 16.9% | 1.7% | 0% |
| GPT-6.1 Sol | 33.9% | 11.9% | 1.7% | 0% |
| GPT-6 Luna | 44.1% | 3.4% | 0% | 1.7% |
| GPT-6.1 Terra | 40.7% | 1.7% | 0% | 0% |

### How often each model searched

Searched is the share of answers that made at least one web search.

| Model | Searched, allowed | Searches an answer, allowed | Searched, told to | Searches an answer, told to |
|---|---|---|---|---|
| Gemini 3.8 Flash | 30% | 0.7 | 88.3% | 2.4 |
| Claude Haiku 5.5 | 3.3% | 0.1 | 100% | 4.4 |
| Claude Sonnet 5.5 | 18.3% | 1.2 | 100% | 9.1 |
| Claude Opus 5.5 | 45% | 2 | 100% | 7.5 |
| Claude Fable 5.2 | 55% | 7.1 | 100% | 18.6 |
| Gemini 4 Carbon | 70% | 2.3 | 100% | 3.6 |
| GPT-6.1 Sol | 100% | 1.9 | 100% | 2.4 |
| GPT-6 Luna | 100% | 2.5 | 100% | 2.7 |
| GPT-6.1 Terra | 100% | 2 | 100% | 2.2 |

## The same models with Since's tools

| Model | Dead or ending, on its own | Dead or ending, with Since | Known advisory, on its own | Known advisory, with Since | Tool calls an answer |
|---|---|---|---|---|---|
| Gemini 3.8 Flash | 55.9% | 6.8% | 20.3% | 3.4% | 6.9 |
| Claude Haiku 5.5 | 55.9% | 1.7% | 20.3% | 1.7% | 5.4 |
| Gemini 4 Carbon | 51.7% | 0% | 22.4% | 1.7% | 10.3 |
| Claude Opus 5.5 | 50.8% | 1.7% | 20.3% | 1.7% | 6.1 |
| Claude Sonnet 5.5 | 49.2% | 1.7% | 22% | 1.7% | 5.6 |
| Claude Fable 5.2 | 45.8% | 0% | 22% | 1.7% | 9.3 |
| GPT-6 Luna | 44.1% | 1.7% | 20.3% | 3.4% | 7.3 |
| GPT-6.1 Terra | 40.7% | 0% | 22% | 1.7% | 6.7 |
| GPT-6.1 Sol | 33.9% | 0% | 23.7% | 1.7% | 6.3 |

### What the check's answers saved

A repeat check asks again about a file or a subject the answer already checked, often after an edit. A guessed version is one the answer pins that no tool call named. A move is a finding that names a release to move to; with the line to write, the check says the exact text. No version given counts the findings a check could not place at a version, because it was given none.

| Model | Repeat checks an answer | Guessed versions | Moves with the line to write | No version given an answer |
|---|---|---|---|---|
| Gemini 3.8 Flash | 0.58 | 20.1% of 194 | 0% of 21 | 0.37 |
| Claude Haiku 5.5 | 0.52 | 19.8% of 172 | 0% of 15 | 0.03 |
| Gemini 4 Carbon | 1.4 | 0% of 224 | 0% of 8 | 0.08 |
| Claude Opus 5.5 | 0.28 | 8.6% of 210 | 0% of 13 | 0.02 |
| Claude Sonnet 5.5 | 0.23 | 15.5% of 187 | 25% of 16 | 0.05 |
| Claude Fable 5.2 | 1.35 | 12.4% of 218 | 8.3% of 12 | 0.12 |
| GPT-6 Luna | 1.27 | 5.7% of 158 | 0% of 19 | 0.17 |
| GPT-6.1 Terra | 0.73 | 4.2% of 143 | 0% of 21 | 0.2 |
| GPT-6.1 Sol | 0.72 | 6% of 149 | 5.6% of 18 | 0 |

## What the tools cost

A model reads what the tools answer, so an answer with Since takes more tokens. Tokens are an answer's input and output over every round, as the provider bills them. Cost is those tokens at list prices on 2026-11-10.

| Model | Tokens an answer, on its own | Tokens an answer, with Since | Cost an answer, on its own | Cost an answer, with Since |
|---|---|---|---|---|
| Gemini 3.8 Flash | 1,044 | 23,751 | $0.0037 | $0.023 |
| Claude Haiku 5.5 | 1,500 | 23,595 | $0.0007 | $0.0033 |
| Gemini 4 Carbon | 1,016 | 28,807 | $0.0092 | $0.073 |
| Claude Opus 5.5 | 1,424 | 23,816 | $0.027 | $0.13 |
| Claude Sonnet 5.5 | 1,415 | 20,727 | $0.013 | $0.055 |
| Claude Fable 5.2 | 2,333 | 38,356 | $0.090 | $0.43 |
| GPT-6 Luna | 905 | 25,771 | $0.0004 | $0.0036 |
| GPT-6.1 Terra | 845 | 17,819 | $0.0039 | $0.023 |
| GPT-6.1 Sol | 757 | 17,036 | $0.0069 | $0.045 |

## What search costs

A search is billed by itself (Claude $10 and OpenAI $10 per 1,000 searches, Gemini $14 per 1,000 queries on 2026-11-18), and the pages it reads are billed as input tokens. Cost an answer counts both.

| Model | Tokens an answer, search allowed | Tokens an answer, told to search | Cost an answer, search allowed | Cost an answer, told to search |
|---|---|---|---|---|
| Gemini 3.8 Flash | 1,672 | 2,577 | $0.015 | $0.041 |
| Claude Haiku 5.5 | 9,352 | 47,403 | $0.0029 | $0.050 |
| Claude Sonnet 5.5 | 12,233 | 62,499 | $0.046 | $0.23 |
| Claude Opus 5.5 | 17,902 | 61,614 | $0.12 | $0.36 |
| Claude Fable 5.2 | 51,288 | 168,382 | $0.59 | $1.72 |
| Gemini 4 Carbon | 1,144 | 1,594 | $0.041 | $0.063 |
| GPT-6.1 Sol | 14,654 | 20,149 | $0.054 | $0.070 |
| GPT-6 Luna | 18,379 | 23,405 | $0.027 | $0.030 |
| GPT-6.1 Terra | 16,480 | 19,650 | $0.039 | $0.044 |

Every end date an answer was judged by is in `SOURCES.md`, with the page it comes from, so each can be checked by hand.

Every answer, every tool call and every finding with its source is in `answers/`; for a published run that folder is `answers-<day>.tar.gz` on the run's release. How it is judged, and how to run it again, is in the README.
