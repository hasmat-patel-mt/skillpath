# AstroStar audit and improvement plan

Phase 1 and 2 of the brief. No site code was changed for this report.

## What the project is

| Area | Finding |
|---|---|
| Stack | Astro 7.4, Tailwind 4, astro-icon (Phosphor), static output. No UI framework, no islands, no hydration directives. |
| Content | Lessons and home page text come from Sanity, with a Markdown fallback for lessons. Schema in `src/content.config.ts`. |
| Routes | `/`, `/lessons/`, `/lessons/[id]/` (25), `/cheatsheet/`, `/museum/`, `404`. 30 pages. |
| JavaScript | About 26 KB of script files in total, all small vanilla scripts. |
| CSS | `global.css` for tokens, plus large `is:global` blocks inside pages. |
| Images | No raster images in pages, so there is nothing to optimise or lazy-load. |
| Forms | Quiz, cheat sheet filter. No server forms. |

## How it was checked

- Scan of all 30 built pages: titles, descriptions, canonical, social tags, headings, ids, internal links.
- Home, lessons index, one lesson, cheat sheet, museum and 404 at 360, 375, 480, 575, 767, 991, 1199, 1200, 1440 and 1920 px.
- All 25 lessons at 360 px only.
- Contrast ratios calculated for the main colour pairs.
- Not checked: screen reader, Lighthouse or Core Web Vitals, Safari and Firefox, the museum without JavaScript.

## What already works

- No horizontal scrolling at any of the ten widths on the main pages.
- One `h1` per page, unique page titles, a skip link, visible focus styles, reduced-motion support.
- Text and link colours pass WCAG AA on white and on the tinted backgrounds (4.66:1 or better).
- No broken internal links. (The scan flags `/museum/#content` and similar, which are script-driven views, not missing anchors.)
- No console errors apart from deliberate test requests to a missing page.

## Issues by priority

### Critical (fix before going live)

1. **Canonical URLs point to `http://localhost:4321`** on 29 pages. `site` is not set in `astro.config.mjs`. Needs your production domain.
2. **Nothing is committed.** All work since the starter commit exists only as local changes, so a large refactor has no safe point to return to. The sibling Studio folder should be checked too.

### High

3. **Three lessons scroll sideways on a 360 px phone:** `islands` (89 px, code), `images-and-assets` (23 px, table), `folder-structure` (10 px, code).
4. **Lesson pages render the whole curriculum twice** (sidebar and phone menu). This duplicates element ids and adds weight. Module headings also appear as `h2` before the page's `h1`.
5. **The home page has the generic landing-page patterns your brief lists.** I added these when following group.app:
   - five gradients (preview frame, three tab panels, closing block)
   - an imitation browser window
   - a small label with an arrow shape above almost every section
   - card grid after card grid: feature cards, five module cards, two promo cards
   - repetition: the three "why Astro" points, the tab cards and the FAQ say overlapping things, and lesson titles appear in both the preview and the module cards
6. **Low contrast in the closing block:** its paragraph is 3.73:1, below the 4.5:1 needed.

### Medium

7. **No Open Graph image or URL, no Twitter card, no sitemap, no `robots.txt`, no structured data.**
8. **Fonts load from Google with a render-blocking stylesheet:** about 167 KB, of which Google Sans Flex is 133 KB because every axis is requested.
9. **Inconsistent values:** more than a dozen different corner radii against three radius tokens, and hard-coded blues and code background colours instead of tokens.
10. **CSS organisation:** page styles are global and use generic names (`.tag`, `.q`, `.opt`, `.ico`, `.row`, `.head`, `.split`), mixed with Tailwind utilities.
11. **Oversized files:** `museum.astro` 1,104 lines, `cheatsheet.astro` 810 (data mixed with markup), `index.astro` 536. Progress bars are written out four times.
12. **Input borders are faint** (1.5:1), for example the cheat sheet search box.

### Low

13. The 404 page reuses the home description and has no `noindex`.
14. Footer and lesson-list links are about 20 px tall. Spacing keeps them acceptable, but they are tight for thumbs.
15. Home tabs support left and right arrows but not Home and End.
16. In "Install & set up", a numbered list that should continue at 7 restarts at 1 when built from Sanity.

## Improvement plan

Brand colours (white and royal blue, as you asked), fonts, URLs, content and every feature stay.

### Step A: fixes with no visible redesign

| Change | Files | Benefit | Issues |
|---|---|---|---|
| Set `site`, add `og:url`, OG image, Twitter card, `robots.txt`, a sitemap endpoint (no new package), course and breadcrumb structured data, `noindex` on 404 | `astro.config.mjs`, `BaseLayout.astro`, `404.astro`, `public/`, `src/pages/sitemap.xml.ts` | Correct indexing and link previews | 1, 7, 13 |
| Wrap long code and let tables scroll inside their own box | `global.css`, `[id].astro` | No sideways scrolling on phones | 3 |
| Render the curriculum once and move it into the menu on phones; demote its headings | `[id].astro`, `CurriculumList.astro` | Valid ids, correct heading order, lighter pages | 4 |
| Fix contrast, input borders, link hit areas, tab keys, list numbering | `global.css`, `index.astro`, `cheatsheet.astro`, `portable-text.ts` | Accessibility and correctness | 6, 12, 14, 15, 16 |
| Self-host fonts with Astro's built-in Fonts API and request only the weights used | `astro.config.mjs`, `BaseLayout.astro`, `global.css` | Faster first paint, no third-party request | 8 |

### Step B: home page refinement (visible change, your call)

- Remove the gradients; use flat brand blue and white.
- Replace the imitation window with a plain, real lesson excerpt and code.
- Turn the five module cards into one numbered course outline.
- Merge the three points, tabs and their cards into one "how a lesson works" section; keep the FAQ short.
- Keep the labels only where they add information.
- Files: `index.astro`, a few new components, the Sanity home schema if fields are dropped.

### Step C: tidy-up with no visible change

- Spacing, radius and colour tokens in `global.css`.
- Components: `ProgressBar.astro`, `SectionHeading.astro`, home sections under `src/components/home/`.
- Move cheat sheet snippets to `src/data/cheatsheet.ts`.
- BEM class names and scoped styles in the files touched.
- Splitting `museum.astro` is left out: it works, and the risk outweighs the gain for now.

## Recommended order

Commit what exists, then A, then B, then C, with a build and the ten-width check after each step.

---

# Implementation report (steps A, B and C)

## AI-pattern cleanup on the home page
- All gradients, the imitation browser window and the arrow-shaped labels are gone.
- Five module cards became one numbered course outline; two promo cards became a plain two-column section.
- Features, their cards and the tabs became one "how a lesson works" section. The three "why Astro" points moved beside the folder tree.
- The large statistics row is now one line under the buttons.

## Changes
- **SEO:** `SITE_URL` setting for canonical and Open Graph addresses, social image (`public/og.png`), Twitter card, `sitemap.xml`, `robots.txt`, course and breadcrumb structured data, `noindex` and own description on the 404 page.
- **Accessibility:** the course list appears once per lesson page, module names no longer break the heading order, stronger input borders, larger footer and outline links, closing block text now passes contrast.
- **Responsive:** wide tables scroll inside their own box. (The audit blamed code blocks too; only tables caused the overflow.)
- **Performance:** fonts are self-hosted through Astro's Fonts API, about 84 KB on a typical page instead of 167 KB.
- **Content:** the numbered list in "Install & set up" resumes at 7 again.
- **Architecture:** `components/home/*`, `StartButton.astro`, `ProgressBar.astro`, `data/cheatsheet.ts`, spacing and radius tokens, scoped styles with `block__element` names.
- **Studio:** home page fields that are no longer shown are hidden, not deleted.

## Testing
- `astro build` passes, with and without `SITE_URL`.
- 122 page and width combinations: no sideways scrolling, one `h1` per page, lesson menu open from 1024 px and closed below. This covers every route, all ten widths on the main pages and all 25 lessons at 360 and 1440 px.
- Quiz completion updates the header, sidebar, button, home outline and start button. The cheat sheet filter works.
- Text of the lesson list, cheat sheet and museum is identical to before; lesson pages differ only by the removed duplicate list.
- Console: only the deliberate requests to a missing page.

## Remaining
- Set `SITE_URL` to the live domain.
- Nothing is committed.
- Not tested: copy buttons (the test browser blocks the clipboard), screen reader, Lighthouse, Safari, Firefox.
- The social image uses a system font, not the brand font.
- `museum.astro` is still one large file, and it keeps its own global styles, as do the cheat sheet, lesson page and quiz.
