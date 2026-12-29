// Demand outlook per course, 1 to 5. These are our own estimates, not forecasts from the sources:
// the sources are the evidence we weighed. Written December 2026; review once a year.

export interface Outlook {
  y2027: number;
  y2028: number;
  why: string;
  source?: { label: string; url: string };
}

const survey = { label: 'Stack Overflow Developer Survey 2026', url: 'https://survey.stackoverflow.co/2026/technology' };
const octoverse = { label: 'GitHub Octoverse 2026', url: 'https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/' };
const blsSoftware = { label: 'US Bureau of Labor Statistics: software developers', url: 'https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm' };
const blsWeb = { label: 'US Bureau of Labor Statistics: web developers and designers', url: 'https://www.bls.gov/ooh/computer-and-information-technology/web-developers.htm' };

export const OUTLOOK: Record<string, Outlook> = {
  'from-html': { y2027: 5, y2028: 5, why: 'JavaScript was the most used language in the 2026 developer survey (62%). Almost all web work builds on it.', source: survey },
  typescript: { y2027: 5, y2028: 5, why: 'Ranked first by contributors on GitHub in 2026, and a common default for new projects.', source: octoverse },
  'front-end': { y2027: 3, y2028: 3, why: 'Web developer jobs are projected to grow slowly (4% over 2025–35), and AI tools may soften that. Strong basics and accessibility set you apart.', source: blsWeb },
  react: { y2027: 5, y2028: 4, why: 'Still one of the most used ways to build web interfaces, with a very large job market and a lot of competition.' },
  nextjs: { y2027: 4, y2028: 4, why: 'A common choice for React apps that need server rendering. Its features change quickly.' },
  astro: { y2027: 3, y2028: 3, why: 'Well suited to content sites. A smaller job market than React, so learn it as an addition.' },
  'react-native': { y2027: 3, y2028: 3, why: 'Steady demand from teams that want one codebase for Android and iOS.' },
  wordpress: { y2027: 3, y2028: 2, why: 'Still runs about 38% of all websites (W3Techs, December 2026), but its share has been falling.', source: { label: 'W3Techs: WordPress usage', url: 'https://w3techs.com/technologies/details/cm-wordpress' } },
  'wordpress-acf': { y2027: 3, y2028: 2, why: 'Useful for custom client sites today. It depends on how WordPress itself does.', source: { label: 'W3Techs: WordPress usage', url: 'https://w3techs.com/technologies/details/cm-wordpress' } },
  python: { y2027: 5, y2028: 5, why: 'Used by 58% in the 2026 developer survey, and central to data and AI work.', source: survey },
  'full-stack': { y2027: 4, y2028: 4, why: 'Teams value people who can ship a whole feature. Part of software development, projected to grow 10% over 2025–35.', source: blsSoftware },
  'system-design': { y2027: 4, y2028: 5, why: 'As AI writes more code, deciding how the parts fit together matters more.' },
  'software-engineering': { y2027: 4, y2028: 4, why: 'Software developer jobs are projected to grow 10% over 2025–35, much faster than average. Entry-level hiring can still be hard.', source: blsSoftware },
  'ai-engineering': { y2027: 5, y2028: 5, why: 'Demand for building with AI models is high and rising. The tools change quickly, so keep learning.' },
  'fde-engineering': { y2027: 4, y2028: 3, why: 'US job postings rose very fast in 2026, from a small base. It is too early to say whether that lasts.', source: { label: 'Dexity: FDE hiring report 2026', url: 'https://dexity.com/intel/fde-hiring-report-2026' } },
  'ai-javascript': { y2027: 4, y2028: 4, why: 'AI features are being added to web apps, and TypeScript ranked first by contributors on GitHub in 2026. Python still leads in AI roles, so learn to read it too.', source: octoverse },
  'ai-web-design': { y2027: 4, y2028: 3, why: 'Teams want sites made faster now. The same tools make simple sites cheaper, so taste, accessibility and code skills are what keep the work valuable.', source: blsWeb },
  'figma-web': { y2027: 3, y2028: 3, why: 'Figma is widely used for interface design, but it is a tool skill. It counts for more next to code or design judgment.', source: blsWeb },
  'brand-design': { y2027: 3, y2028: 3, why: 'Businesses keep needing an identity, but AI makes generic logos cheap. Strategy and judgment are what people pay for.' },
  threejs: { y2027: 3, y2028: 3, why: 'A specialist skill with a smaller job market than general front-end work. It helps you stand out where sites compete on experience.' },
  'shopify-store': { y2027: 3, y2028: 3, why: 'Online stores keep needing developers, but headless builds are a smaller slice of that work than themes, so learn themes too.' },
  webflow: { y2027: 3, y2028: 3, why: 'Used by marketing teams and agencies. AI builders make simple sites cheaper, so clean structure and code skills matter.' },
  'ui-design': { y2027: 3, y2028: 3, why: 'Web and digital interface designer jobs are projected to grow 6% over 2025–35, faster than average. AI speeds up drawing screens, so accessibility, systems and code knowledge set you apart.', source: blsWeb },
  'product-design': { y2027: 3, y2028: 3, why: 'Web and digital interface designer jobs are projected to grow 6% over 2025–35. AI speeds up screen work, so research and judgement count most.', source: blsWeb },
};
