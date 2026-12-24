// The path shown on /courses/switching-from-html/.
// `learn` holds lesson ids from src/content/tracks/; the page fails to build if one is wrong.

export interface Stage {
  level: 'Start' | 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  title: string;
  learn: string[];
  build: string;
  ready: string[];
  /** Shown on the stage where a learner can start applying. */
  milestone?: string;
}

export interface Path {
  id: string;
  title: string;
  fit: string;
  stages: Stage[];
}

const bridge = (...slugs: string[]) => slugs.map((s) => `from-html/${s}`);
const ai = (...slugs: string[]) => slugs.map((s) => `ai-engineering/${s}`);
const se = (...slugs: string[]) => slugs.map((s) => `software-engineering/${s}`);
const fde = (...slugs: string[]) => slugs.map((s) => `fde-engineering/${s}`);

/** Everyone does this first, whichever role they choose. */
export const START: Stage = {
  level: 'Start',
  title: 'From building pages to programming',
  learn: bridge('what-you-already-know', 'javascript-basics', 'lists-and-objects', 'the-page-and-events', 'async-and-fetch', 'terminal-node-and-git', 'typescript-basics', 'your-first-server'),
  build: 'A small app of your own: a form, a list, data saved on your server and a clear message when something fails.',
  ready: [
    'You can write a function from an empty file without copying',
    'You can read an error message and find the line that caused it',
    'Your page sends data to your server and shows the reply',
  ],
};

export const PATHS: Path[] = [
  {
    id: 'software',
    title: 'Software engineer',
    fit: 'The closest step from HTML work: you keep your front-end strength and add the back end. A good choice if you are unsure.',
    stages: [
      {
        level: 'Beginner',
        title: 'Work like a developer',
        learn: se('what-is-software-engineering', 'version-control', 'readable-code', 'testing', 'debugging'),
        build: 'Rebuild your Start project with Git branches, tests and a README someone else can follow.',
        ready: ['A stranger can run your project from the README', 'You fix bugs by reproducing them first'],
      },
      {
        level: 'Intermediate',
        title: 'Build whole applications',
        learn: se('front-end-with-react', 'data-and-apis', 'databases-and-sign-in', 'system-design', 'security-basics', 'shipping-and-operating', 'capstone-project', 'getting-hired'),
        build: 'The capstone: a team request tracker with sign-in, a database, a React front end and automatic tests, deployed where other people can use it.',
        ready: ['Each user sees only their own data', 'A push runs your tests and you can undo a release', 'You can add a small feature while explaining it'],
        milestone: 'Job-ready point: start applying once your capstone passes its own checklist.',
      },
      {
        level: 'Advanced',
        title: 'Make it fast and dependable',
        learn: se('advanced-performance-and-scale'),
        build: 'Measure your app, fix its slowest part and keep it working while an outside service is down.',
        ready: ['You can show numbers before and after a change', 'You have diagnosed a problem in something running live'],
      },
      {
        level: 'Expert',
        title: 'Shape systems and help others',
        learn: se('expert-architecture-and-leading'),
        build: 'Over years, not weeks: own a system used by many people, migrate part of it and mentor someone.',
        ready: ['Others come to you for design decisions', 'People you have helped now work without you'],
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI engineer',
    fit: 'For people who enjoy experiments. You still need ordinary programming, so finish the Start stage and the software beginner stage first.',
    stages: [
      {
        level: 'Beginner',
        title: 'Call a model and get useful answers',
        learn: ai('what-is-ai-engineering', 'first-model-call', 'writing-prompts', 'streaming-tokens-and-cost'),
        build: 'A page where someone pastes text and gets a summary, with the key kept on your server.',
        ready: ['You handle a cut-off or declined reply', 'You know roughly what one request costs'],
      },
      {
        level: 'Intermediate',
        title: 'Connect it to real data and actions',
        learn: ai('structured-output', 'tool-use', 'retrieval', 'agents', 'evals', 'shipping-ai-features', 'capstone-project', 'getting-hired'),
        build: 'The capstone: an assistant that answers from documents with sources, with thirty eval cases and a spending cap.',
        ready: ['You can say how often it is right, with numbers', 'A risky action asks a person first', 'You know what one question costs'],
        milestone: 'Job-ready point, together with the software engineering beginner and intermediate stages.',
      },
      {
        level: 'Advanced',
        title: 'Run it at scale',
        learn: ai('advanced-context-and-cost'),
        build: 'Cut the cost or delay of your assistant and prove with evals that quality held.',
        ready: ['You track cost per completed task', 'A model change goes through your evals first'],
      },
      {
        level: 'Expert',
        title: 'Design systems and judge risk',
        learn: ai('expert-ai-systems'),
        build: 'Over years: take a feature that matters to real users from idea to dependable service and lead its design.',
        ready: ['You can explain when not to use a model', 'Your limits hold even when the model is wrong'],
      },
    ],
  },
  {
    id: 'fde',
    title: 'Forward deployed engineer',
    fit: 'Rarely a first engineering job, because you work alone with customers on live systems. Your client experience helps; get some shipping experience first.',
    stages: [
      {
        level: 'Beginner',
        title: 'Find and scope problems',
        learn: fde('what-is-fde', 'finding-the-problem', 'scoping-a-first-slice'),
        build: 'Interview someone with a real chore and write a one-page scope for a tool that removes it.',
        ready: ['They agree your description of the problem', 'You have a number to improve'],
      },
      {
        level: 'Intermediate',
        title: 'Deliver inside their world',
        learn: fde('their-data-and-systems', 'integrating-messy-data', 'prototype-to-production', 'working-with-stakeholders', 'handover-and-product-feedback', 'capstone-project', 'getting-hired'),
        build: 'The capstone: build that tool with data shaped like theirs, run a small pilot and hand it over with a runbook.',
        ready: ['Someone uses it without you in the room', 'They can fix a common failure themselves', 'You have a number from before and after'],
        milestone: 'Job-ready point, if you also have experience shipping software that others use.',
      },
      {
        level: 'Advanced',
        title: 'Lead a customer project',
        learn: fde('advanced-leading-an-engagement'),
        build: 'Run a project with several stakeholders, from discovery to handover, reporting every week.',
        ready: ['You have told a customer bad news early', 'The project has an owner after you leave'],
      },
      {
        level: 'Expert',
        title: 'Turn field work into product',
        learn: fde('expert-from-field-to-product'),
        build: 'Over years: spot needs that repeat across customers and get them built into the product.',
        ready: ['Your proposals change what product teams build', 'Newer engineers deliver using your playbooks'],
      },
    ],
  },
];

/** What years of HTML work are worth in each role. */
export const STRENGTHS: { have: string; use: string }[] = [
  { have: 'Semantic HTML and accessibility', use: 'Interfaces that pass review and work for everyone, which many applicants cannot show.' },
  { have: 'CSS and responsive layout', use: 'Finished-looking projects, and tools a customer can use on whatever device they have.' },
  { have: 'Browser developer tools', use: 'The start of real debugging: network requests, errors and performance.' },
  { have: 'Turning designs and vague requests into pages', use: 'Scoping work, asking the right questions and delivering in small steps.' },
  { have: 'Deadlines, clients and newer colleagues', use: 'The judgement and communication that senior roles are hired for.' },
];

/** A senior HTML developer often knows some of the start already. Skip only what you can do unaided. */
export const SKIP_CHECK: { can: string; lesson: string }[] = [
  { can: 'Write a function, with a decision in it, from an empty file', lesson: 'from-html/javascript-basics' },
  { can: 'Filter a list of objects and total one of their fields', lesson: 'from-html/lists-and-objects' },
  { can: 'Handle a form submit and add to the page safely', lesson: 'from-html/the-page-and-events' },
  { can: 'Fetch data and show loading, success and failure', lesson: 'from-html/async-and-fetch' },
  { can: 'Run a script with Node, install a package and commit with Git', lesson: 'from-html/terminal-node-and-git' },
  { can: 'Type a data shape in TypeScript, including an optional field', lesson: 'from-html/typescript-basics' },
  { can: 'Write a server route that rejects bad input with the right status', lesson: 'from-html/your-first-server' },
];
