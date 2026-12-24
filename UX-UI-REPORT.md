# SkillPath HUB: UX and UI report

Date: 24 December 2026. "Before" is the live site (commit `cca0030`). "After" is the local build, not yet deployed.

## The site

- **Purpose:** free, short courses (development, design) and daily English practice.
- **Audience:** HTML developers moving into code, and Indian learners practising English for work.
- **Journeys:** find a course, read lessons, track progress, come back; or follow the daily English plan.
- **Design system:** Figtree; blue `#2358da`; neutral surfaces; 10px controls, 16px cards, pill filters; one 1230px container. It is consistent and was kept.
- **No accounts, payments, sign-up forms, testimonials, galleries, modals or mega menus.** Items in the brief about those do not apply.

## Issues, recommendations and status

| # | Problem | Why it matters | Change | Priority | Status |
|---|---|---|---|---|---|
| 1 | Third-party test questions were public, some answers guessed | Trust and rights | Removed | Critical | Done |
| 2 | 13 English tabs, most hidden off-screen | Pages could not be discovered | Three rows: Plan, Practise, Learn | High | Done |
| 3 | No way to search courses; very long list on phones | Slow to find a course | Search box; shorter cards on phones | High | Done |
| 4 | 68 WordPress lessons in one list | Overwhelming; place lost | Folded modules | High | Done |
| 5 | Returning learners saw "Start lesson 1" | Extra steps | "Continue with lesson N" | High | Done |
| 6 | "5 min" beside a 4-hour lesson plan | Misleading effort | "5 min read · 4 hours with practice" | Medium | Done |
| 7 | Site name missing on phones | Weak identity | "SkillPath" shown from 360px | Medium | Done |
| 8 | Four different page-title sizes | Inconsistent hierarchy | One responsive size | Medium | Done |
| 9 | Some controls under 24px tall | Hard to tap | Larger hit areas | Medium | Mostly done |
| 10 | Very long pages with no quick way up | Tiring on phones | "Back to top" button | Medium | Done |
| 11 | English form fields had different corners from buttons | Visual inconsistency | 10px radius | Low | Done |
| 12 | Low-contrast code comments | Hard to read | Lighter colours | Medium | Done |
| 13 | Progress page scrolled sideways on phones | Broken feel | File picker limited to the width | Medium | Done |

## Before and after

| Measure | Before | After |
|---|---|---|
| WordPress course page, phone screens | 15.2 | 5.6 |
| Questions page, phone screens | 28.6 | 9.5 |
| Home page, phone screens | 11.9 | 12.6 |
| Courses page, phone screens | 13.7 | 14.4 |
| English menu hidden off-screen (px) | 805 | 0 |
| Pages that scroll sideways | 1 | 0 |
| Page-title sizes on a phone | 24, 28, 36px and others | 30px |

The home and Courses pages are **not shorter**: card summaries are clipped, but each card now also shows a learning-time line.

## Reusable patterns

- Page title: `#main h1` in `src/styles/global.css`.
- Long lesson list: give lessons a `section` and `TrackList.astro` folds them.
- Resume button: `data-continue` plus `src/scripts/continue.ts`.
- Back to top: `.to-top` in `BaseLayout.astro`.

## Responsive check

No sideways scrolling on 16 sample pages at 320, 375, 576, 768, 992, 1280 and 1440px.

## Accessibility review (towards WCAG 2.2 AA)

Checked: text contrast (automated, earlier today), headings, form labels, link and button names, image descriptions, visible focus on the header, target size.

Not checked: screen readers, a full keyboard pass, reduced motion on every effect, 200% zoom, Safari and Firefox.

Known gaps:
- The row of lesson step bars in long courses has very small targets. The lesson list and previous/next links do the same job.
- The home and lesson redirect pages were not all inspected by eye.

## Testing and performance

- Build passes; 402 pages; no broken internal links or anchors.
- Course search, resume button, mistake form and back-to-top were exercised. Recording and read-aloud voices were not.
- A sample English page loaded 8 local files (about 300 KB before compression) and nothing from other sites. No speed score was measured.

## Remaining recommendations

1. **Home page (needs your decision):** add one clear starting action, for example "New to code? Start with JavaScript".
2. Shorten the home and Courses pages: show each group's first three courses with "See all".
3. Set `SITE_URL` in Vercel so the sitemap is filled.
4. Pick a colour and font pair, or keep the current ones.
5. Watch two or three real learners find a course and finish a lesson.
6. Split the longest WordPress lessons; add quizzes to the imported ones.
