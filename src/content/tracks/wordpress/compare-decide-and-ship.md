---
title: "Compare, decide, and ship"
description: "Measure all three builds the same way, score them, write the report and decision guide, then deploy the strongest to staging with a handoff."
order: 45
section: "Module 12: Same brief, three builds"
minutes: 15
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Measure</b> Lighthouse, weight, DOM, editor test.

<em>Hour 2 · Guided</em> <b>Score &amp; write</b> Matrix, COMPARISON.md, decision guide.

<em>Hour 3 · Build alone</em> <b>Deploy</b> Staging with the Module 11 checklist.

<em>Hour 4 · Review</em> <b>Handoff</b> Docs, walkthrough, retrospective.

## Senior HTML developer fast-track

<p>Lesson 45 is the whole of <strong>Day 29</strong> of the 30-day plan. Do all the hands-on tasks.</p>

<strong>Skim (you already know this)</strong> 

<p>Presentation basics.</p>

<strong>Spend your time on</strong> 

<p>Evidence-based comparison, deployment from Module 11 and a handoff a client could actually use.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Case study</td><td>COMPARISON.md with measured numbers</td></tr><tr><td>Go-live</td><td>Staging deploy + checklist</td></tr><tr><td>Handoff</td><td>Documentation + short walkthrough recording</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Present the comparison as if pitching to a client and recommend one approach with reasons and risks.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+site+handoff+to+client+checklist">WordPress project handoff</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+developer+portfolio+case+study">WordPress case study portfolio</a></li><li><a href="https://www.youtube.com/results?search_query=deploy+wordpress+staging+site+tutorial">Deploy WordPress to staging</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Measure all three the same way

<p>A comparison is only fair if the test conditions match. Use the same browser, same network and CPU settings, same content, and ideally the same staging host for all three. Use <strong>Chrome DevTools → Lighthouse</strong> in an incognito window (extensions off), in <em>Navigation</em> mode on <em>Mobile</em>, once per page. Do <strong>three runs</strong> and keep the <em>median</em>, because single scores vary.</p>

<table>
<thead><tr><th>What</th><th>How to measure</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>Lighthouse scores</td><td>DevTools → Lighthouse (Performance, Accessibility, Best Practices, SEO)</td><td>A repeatable lab test of speed and quality basics. It is a lab score, not what real visitors feel.</td></tr>
<tr><td>Core metrics</td><td>Lighthouse report: LCP (loading), CLS (visual stability), TBT (a lab stand-in for responsiveness)</td><td>These map to the real-user metrics Google uses (LCP, CLS, INP).</td></tr>
<tr><td>Page weight</td><td>DevTools → Network, tick <em>Disable cache</em>, reload, read the status bar "transferred" and requests</td><td>Heavier pages cost visitors on mobile data.</td></tr>
<tr><td>DOM nodes</td><td>Lighthouse "Avoid an excessive DOM size" audit, or the console snippet below</td><td>A large DOM slows rendering and editing.</td></tr>
<tr><td>Database queries</td><td>Query Monitor plugin (local only), Queries panel for the Home page</td><td>Shows hidden cost of loops and options.</td></tr>
<tr><td>Real-user data</td><td>PageSpeed Insights (needs a public URL) and the web.dev guidance</td><td>Staging behind a password cannot be tested publicly; say so in the report.</td></tr>
</tbody>
</table>

<p>A quick console snippet to read DOM size and transfer size for the current page (run it after the page has fully loaded):</p>

DevTools console


````text
const nodes = document.querySelectorAll('*').length;
const nav = performance.getEntriesByType('navigation')[0];
const res = performance.getEntriesByType('resource');
const bytes = nav.transferSize + res.reduce((sum, r) => sum + r.transferSize, 0);
console.table({
	'DOM nodes': nodes,
	'Requests': res.length + 1,
	'Transferred (KB)': Math.round(bytes / 1024),
	'Scripts': res.filter((r) => r.initiatorType === 'script').length,
	'Stylesheets': res.filter((r) => r.initiatorType === 'link' || r.initiatorType === 'css').length
});
````


<p>Cross-origin resources may report a size of 0 here, so treat the Network panel as the source of truth for total weight and use the snippet as a quick cross-check. Record the numbers in a table and note the date, the WordPress, theme, plugin versions, and whether any caching plugin was active (none, ideally).</p>

## 2 The editor experience test

<p>Performance is only half the story. A site that a client cannot safely edit costs money for years. Ask a <strong>non-developer</strong> (a friend, a family member, a colleague from another team) to complete the same five tasks on each build, while you watch silently and time them:</p>

<ol>
<li>Change the phone number so it updates everywhere it appears.</li>
<li>Add a new service with a title, short description, and image.</li>
<li>Change the main headline on the Home page.</li>
<li>Reorder the services (or hide one).</li>
<li>Find out where a contact-form enquiry went (email, dashboard, or "I cannot tell").</li>
</ol>

<p>Record for each task: time taken, did they succeed, did they break the layout, did they need help. Do not coach. Where they hesitate is the finding. If you cannot find a tester, run the test yourself with the <em>Editor</em> role and a fresh mindset, and say in the report that the test was not independent.</p>

<blockquote>

<p><strong>What to listen for</strong>"I am scared to click that" is a stronger signal than any score. Tools that expose layout controls everywhere give freedom but also ways to break the design; tools with fixed fields remove that risk but limit flexibility.</p></blockquote>

## 3 The scoring matrix

<p>Score each build from 1 (poor) to 5 (excellent) against criteria that matter to <em>clients</em>, then multiply by weights that reflect the brief. Weights are the honest part: the "winner" changes when the client's priorities change.</p>

<table>
<thead><tr><th>Criterion</th><th>Suggested weight (default brief)</th><th>A · Gutenberg</th><th>B · Elementor</th><th>C · ACF Pro</th><th>What a 1 and a 5 mean</th></tr></thead>
<tbody>
<tr><td>Performance (Lighthouse, weight, DOM)</td><td>15%</td><td>__ / 5</td><td>__ / 5</td><td>__ / 5</td><td>1: poor scores, heavy; 5: fast, light</td></tr>
<tr><td>Editor experience (non-developer test)</td><td>20%</td><td>__ / 5</td><td>__ / 5</td><td>__ / 5</td><td>1: tasks failed or broke layout; 5: fast, confident, safe</td></tr>
<tr><td>Maintainability (updates, structure, reuse)</td><td>15%</td><td>__ / 5</td><td>__ / 5</td><td>__ / 5</td><td>1: hand edits in many places; 5: single source, in Git</td></tr>
<tr><td>Build speed (hours actually spent)</td><td>10%</td><td>__ / 5</td><td>__ / 5</td><td>__ / 5</td><td>1: far over the time-box; 5: finished early</td></tr>
<tr><td>Design flexibility and fidelity to the brief</td><td>10%</td><td>__ / 5</td><td>__ / 5</td><td>__ / 5</td><td>1: many deviations; 5: pixel-faithful and easy to extend</td></tr>
<tr><td>Cost and licensing (up-front and yearly)</td><td>10%</td><td>__ / 5</td><td>__ / 5</td><td>__ / 5</td><td>1: several paid licences; 5: none required</td></tr>
<tr><td>Handoff effort (docs, training needed)</td><td>10%</td><td>__ / 5</td><td>__ / 5</td><td>__ / 5</td><td>1: needs long training; 5: almost self-explaining</td></tr>
<tr><td>Security and update risk</td><td>10%</td><td>__ / 5</td><td>__ / 5</td><td>__ / 5</td><td>1: many third-party parts, custom code unreviewed; 5: small, reviewed surface</td></tr>
<tr><td><strong>Weighted total</strong> </td><td><strong>100%</strong> </td><td>__</td><td>__</td><td>__</td><td>Sum of (score × weight)</td></tr>
</tbody>
</table>

<p>Compute the total as <code>score × weight</code>, summed. For example, 4 × 0.20 plus 3 × 0.15 and so on. <strong>Then change the weights</strong> for three different imaginary clients (see the decision guide below) and see whether the ranking flips. If it never flips, your scores are probably too blunt.</p>

<blockquote>

<p><strong>Avoid fake precision</strong> A weighted total of 3.87 versus 3.82 is a tie. Report differences smaller than about half a point as "comparable". Back every score with one sentence of evidence from your logs and measurements, never from a feeling.</p></blockquote>

## 4 Write COMPARISON.md

<p>Write the report for a <em>smart non-technical reader</em> such as a client or manager. Lead with the recommendation, then the evidence. Copy this template into the repo root and fill it in:</p>

COMPARISON.md


````text
# Same brief, three builds: comparison

Author: <name>   Date: <date>   Brief: Brightside Bookkeeping (fictional)

## 1. Recommendation (read this first)
For this brief I recommend <A | B | C> because <two or three plain-English
reasons>. I would choose differently if <condition>.

## 2. What was built
| Build | Approach | Plugins / licences | Repo folder |
|-------|----------|--------------------|-------------|
| A | Block theme + theme.json + patterns | <list> | build-a-gutenberg/ |
| B | Hello Elementor + Elementor Pro | <list> | build-b-elementor/ |
| C | Hybrid theme + ACF Pro | <list> | build-c-acf/ |

Scope kept identical: Home, Services (archive), Contact; Services and
Testimonials CPTs; one contact form.

## 3. Measurements
Conditions: <browser, throttling, host, date, caching>. Median of 3 runs.

| Metric (Home, mobile) | A | B | C |
|-----------------------|---|---|---|
| Lighthouse performance | | | |
| Lighthouse accessibility | | | |
| LCP (s) / CLS / TBT (ms) | | | |
| Page weight (KB) / requests | | | |
| DOM nodes | | | |
| Database queries (Query Monitor) | | | |

## 4. Time
| Build | Planned | Actual | Biggest time sink |
|-------|---------|--------|-------------------|
| A | 4 h | | |
| B | 4 h | | |
| C | 4 h | | |

## 5. Editor experience test
Tester: <role, independent? yes/no>
| Task | A | B | C |
|------|---|---|---|
| Change phone number everywhere | | | |
| Add a service | | | |
| Change Home headline | | | |
| Reorder / hide a service | | | |
| Find form enquiries | | | |
Observations: <what confused them, what they broke>

## 6. Scoring matrix (weights: <state them>)
<paste the filled matrix, with one line of evidence per score>

## 7. Where each build was strongest and weakest
- A: ...
- B: ...
- C: ...

## 8. Risks and limits of this experiment
Small site, one tester, one developer's skill, lab (not field) data,
licensing prices not included <or: included as ...>.

## 9. Decision guide
<table: client situation -> recommended approach -> why>

## 10. What I would do next
<3 bullet points>
````


<p>Notice section 8. Naming your own limits makes the rest of the report more credible, not less.</p>

## 5 A decision guide: which approach for which client

<p>There is no universal winner. Use this table as a <em>starting point</em>, then adjust it with your own measurements, because your results are the evidence:</p>

<table>
<thead><tr><th>Client situation</th><th>Often fits best</th><th>Why (and the catch)</th></tr></thead>
<tbody>
<tr><td>Small brochure site, one editor, tight budget, long-term simplicity</td><td>Block theme (A)</td><td>No licence, light output, native editor. Catch: structured data and forms need plugins or code; very custom layouts take block skill.</td></tr>
<tr><td>Marketing team that redesigns pages often and wants visual control</td><td>Elementor (B)</td><td>Fast visual iteration with templates. Catch: licence cost, more weight, risk of off-brand edits unless locked down; moving away later is hard.</td></tr>
<tr><td>Content-heavy site with repeating, structured content (directories, listings, staff, products)</td><td>ACF-based (C)</td><td>Typed fields give consistency, queries, and a clear editing screen. Catch: needs a developer for new layouts; ACF Pro licence.</td></tr>
<tr><td>Client edits text but must not change design</td><td>C, or A with locked patterns</td><td>Fixed fields or restricted blocks prevent accidental breakage.</td></tr>
<tr><td>Agency delivering many similar sites</td><td>C or a block-based starter</td><td>Reusable code, Git workflow, review. Catch: investment in a starter and standards.</td></tr>
<tr><td>Very tight deadline, site is temporary</td><td>B or A with patterns</td><td>Fastest to a decent result. Catch: do not let "temporary" become permanent without a review.</td></tr>
<tr><td>Needs e-commerce, memberships, or booking</td><td>Decide by the plugin, not the builder</td><td>WooCommerce or a booking plugin drives the stack; all three approaches can host it with varying template effort.</td></tr>
</tbody>
</table>

<p>Also ask these questions in any client meeting: <em>Who edits the site and how often? What must never break? What is the three-year budget, including licences? Who maintains it after launch?</em> The answers usually decide the approach faster than any benchmark.</p>

## 6 Deploy the best version to staging

<p>Pick the build that your matrix, adjusted for this brief's weights, supports. Deploy it using the process and go-live checklist you wrote in Module 11. Do <em>not</em> improvise a new process on the last day. A condensed reminder of what that checklist covers:</p>

<ul>
<li><strong>Backup first:</strong> database and <code>wp-content</code> (staging is a copy; production is never touched in this exercise).</li>
<li><strong>Move code via Git</strong> or your deploy method, and content via export or a database copy; check <code>uploads/</code> is present.</li>
<li><strong>Fix URLs</strong> after a database copy, with a dry run first:
terminal (WP-CLI on the staging server)

````text
wp search-replace 'http://capstone-a.local' 'https://staging.example.com' --dry-run
wp search-replace 'http://capstone-a.local' 'https://staging.example.com' --skip-columns=guid
wp rewrite flush
````

</li>
<li><strong>Production-safe settings:</strong> <code>WP_DEBUG</code> off, debug display off, search engines discouraged on staging, HTTPS on, correct file permissions.</li>
<li><strong>Check licences and keys</strong> (Elementor Pro, ACF Pro) are entered on the staging site and not committed to Git.</li>
<li><strong>Smoke test:</strong> every page, the form (real email arrives), the archive, a single service, a 404, mobile view, and the admin login.</li>
<li><strong>Re-run Lighthouse</strong> on staging; production-like hosting often changes the numbers, so record that difference.</li>
</ul>

<blockquote>

<p><strong>Never</strong> Do not run search-replace without a backup or a <code>--dry-run</code> first, and do not test with real customer data.</p></blockquote>

## 7 Handoff documentation and the client walkthrough

<p>The client does not read your code. Handoff is the set of things that lets them (and the next developer) run the site without you. Check each box before you call a project finished:</p>

<ul>
<li>README in the repo: what the site is, how to run it locally, how to deploy.</li>
<li>Access list: hosting, domain, DNS, admin users, licence owners (names and roles, not passwords in the document; use a password manager).</li>
<li>Plugin and theme list with versions and why each exists, plus the update policy.</li>
<li>Editing guide with screenshots for the five tasks from the editor test.</li>
<li>Backup and restore instructions, and who is responsible.</li>
<li>Where form enquiries go, and what to do if emails stop arriving.</li>
<li>Known limitations and recommended next steps (so the client does not mistake them for bugs).</li>
<li>Support terms: what is included, response time, how to ask.</li>
</ul>

<p>Then rehearse a <strong>10-minute walkthrough</strong> you could give on a video call. A script:</p>

<ol>
<li><strong>Minute 0–1:</strong> "Here is what we agreed to build and what is done." Show the three pages on a phone.</li>
<li><strong>Minute 1–4:</strong> Log in. Show where the phone number lives and change it live. Show adding a service.</li>
<li><strong>Minute 4–6:</strong> Show the contact form: send a test message and show where it arrives.</li>
<li><strong>Minute 6–8:</strong> Say plainly what <em>not</em> to touch, and how to undo a mistake (revisions, backups).</li>
<li><strong>Minute 8–10:</strong> Updates, backups, who to call, and what comes next. Ask what is unclear and write it down.</li>
</ol>

<p>If you can explain the site without technical terms, you understand it. If you cannot, that is the part to revisit.</p>

## 8 Retrospective, celebration, and what to learn next

<p>You have gone from "what is <code>wp-config.php</code>?" to building one site three ways, measuring it, and defending a recommendation. That is a real professional skill set, and it is worth pausing to acknowledge. Then write down three things you would do differently next time. That list is more valuable than the code.</p>

<p>What you have <em>not</em> covered is just as honest to admit. Here are sensible next steps, each a deep topic of its own:</p>

<table>
<thead><tr><th>Topic</th><th>Why learn it</th><th>Good first step</th></tr></thead>
<tbody>
<tr><td>WooCommerce</td><td>Most client requests for "a shop" land here.</td><td>Build a small store with one product type and test checkout in test mode.</td></tr>
<tr><td>Headless WordPress</td><td>Using WordPress as a content API for a separate front end.</td><td>Revisit the REST API (Module 11) and render posts in a small JavaScript app.</td></tr>
<tr><td>Advanced block development</td><td>Custom blocks, dynamic blocks, block bindings, and interactivity.</td><td>Scaffold a block with the official create-block tool and read the Block Editor Handbook.</td></tr>
<tr><td>Performance engineering</td><td>Caching layers, image pipelines, database tuning.</td><td>Take your worst build and halve its page weight, measuring each step.</td></tr>
<tr><td>WP-CLI automation</td><td>Repeatable installs, migrations, and maintenance.</td><td>Script your capstone setup so a fresh site rebuilds in one command.</td></tr>
<tr><td>CI/CD</td><td>Automatic tests and deployments from Git.</td><td>Add linting (PHPCS with WordPress standards) and a deploy-on-merge job to staging.</td></tr>
</tbody>
</table>

<p>Do not try to learn all six. Pick the one a real project needs next, and build something small with it.</p>

## Hands-on tasks

<ul>
<li>
Measure all three builds (three Lighthouse runs each, page weight, DOM nodes) and record the median in a table.
</li>
<li>
Run the five-task editor test with a non-developer (or document that it was not independent) on all three builds.
</li>
<li>
Fill the scoring matrix with evidence per score, then re-run it with three different client weightings.
</li>
<li>
Write and commit <code>COMPARISON.md</code> including the decision guide, and deploy the strongest build to staging using your Module 11 go-live checklist.
</li>
<li>
Complete the handoff checklist and give the 10-minute walkthrough to a person or a recording.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Testing under different conditions.</b> A different network profile, caching plugin, or host between builds makes the numbers meaningless. Fix the conditions and write them down.</li>
<li><b>Choosing a favourite first and scoring to match.</b> Fill in measured evidence before you look at the total, and let the weights come from the brief rather than your preference.</li>
<li><b>Skipping the handoff because "it works".</b> A site nobody else can edit or restore is unfinished. The checklist is part of the deliverable.</li>
</ul>

## Self-check

<details><summary>Why take the median of three Lighthouse runs instead of the best score?</summary>
Lab scores vary from run to run. The median is a fair, repeatable number; picking the best would flatter whichever build you favour.
</details>

<details><summary>How can the "winning" approach change without any code changing?</summary>
The weights change. A client who values easy visual editing weights editor experience higher than one who values lowest running cost, and the same scores produce a different total.
</details>

<details><summary>What belongs in a handoff besides the working site?</summary>
Access and licence ownership, version and plugin lists, an editing guide, backup and restore steps, where form enquiries go, known limitations, and support terms.
</details>

Mark Lesson 45 complete
