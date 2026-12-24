# Learning research: what the course needs, and what it doesn't

Nothing on the site was changed for this report.

## The course today

Measured from the Markdown copies of the lessons.

| | |
|---|---|
| Lessons | 31 (13 marked Beginner) |
| Prose | about 9,700 words, roughly 310 per lesson |
| Code blocks | 192 |
| Quiz questions | 97, of which 34 have an explanation |
| Lessons with a practice task | at most 1 |
| Stated study time | 285 minutes. Reading the prose takes about 48; code takes longer, but the figure looks high. |

### The quizzes can be passed without knowing the answer

- The right answer is **B in 61 of 97** questions, A in 26, C in 10 and **never D**.
- The right answer is the **longest option in 61 of 97**.
- Options are always shown in the same order.

60 questions start with "What", "Which" or "Where"; 21 ask "How", "Why" or "When".

## What others do

| Course | Approach |
|---|---|
| [Official Astro tutorial](https://docs.astro.build/en/tutorial/0-introduction/) (free) | One blog built across 6 units, hands-on steps, a check-in opening each unit |
| [learnastro.dev](https://learnastro.dev/) (paid, listed at $150) | 17 modules, 175 lessons, 17 hours, a portfolio project, a Discord server |
| [Svelte tutorial](https://svelte.dev/tutorial) (free) | A short explanation beside an in-browser exercise, with a "solve" button |

The common thread is that learners **write code**. This course mostly asks them to read it.

## What the research supports

From the US Institute of Education Sciences guide [Organizing Instruction and Study to Improve Student Learning](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) (2007), with its own evidence ratings:

| Recommendation | Evidence | Here |
|---|---|---|
| Use quizzes to bring back key material | Strong | Quizzes exist, but nothing comes back later |
| Ask deep "why" and "how" questions | Strong | About 1 in 5 |
| Space learning over time | Moderate | Missing |
| Alternate worked examples with problems to solve | Moderate | Examples yes, problems no |
| Combine graphics with words | Moderate | Very little |

[Worked examples](https://en.wikipedia.org/wiki/Worked-example_effect) help beginners most. Removing steps gradually moves them to solving problems, and the same examples can slow down people who already know the material.

Limits: the guide is from 2007 and draws on school and university subjects, not web development. The worked-example source is a secondary summary. I could not open the Dunlosky 2013 review or a guide on writing multiple-choice questions.

## What is needed, in order

| # | Change | Effort | Why |
|---|---|---|---|
| 1 | Mix the option order, then even out option lengths | Small, then an editing pass | Quizzes currently reward guessing |
| 2 | Add a "Try it" task to each lesson, with a hidden solution | 31 short tasks | The biggest gap |
| 3 | Rewrite some recall questions as "why" or "what will this print" | Editing pass | Strong evidence |
| 4 | A review page that brings back missed and older questions | Medium, browser storage only | Spacing and re-testing |
| 5 | One project that grows module by module | Large | Joins the lessons together |
| 6 | Correct the reading times | Small | Honest expectations |

Start with 1 and 2.

## What is not needed

**Don't build these now.** Nothing in the research above calls for them.

- Accounts, login or a database for this site. Browser storage is enough.
- An in-browser code editor. Link to [astro.new](https://astro.new) for practice.
- Video, certificates, badges, leaderboards or a community server.
- More lessons before the existing ones have practice tasks.

**Already there, and optional.** These are judgement calls, not research findings.

- **Museum:** enjoyable and shows progress, but teaches nothing by itself. It is also the largest file. Keep it if you like it; don't spend more on it.
- **Home page "how a lesson works" and FAQ:** promotion, not learning. The FAQ also appears on the Q&A page.
- **Q&A page:** useful for revision, but it lets learners look up quiz answers.

Keep the lessons, quizzes and cheat sheet.
