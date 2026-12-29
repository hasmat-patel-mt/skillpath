// The three engineering courses, and the comparison shown on /courses/.
// Lessons live in src/content/tracks/<course id>/.

export interface Track {
  id: 'from-html' | 'typescript' | 'front-end' | 'react' | 'nextjs' | 'react-native' | 'python' | 'full-stack' | 'ai-engineering' | 'fde-engineering' | 'software-engineering' | 'system-design' | 'product-design' | 'ui-design' | 'ai-javascript' | 'ai-web-design' | 'figma-web' | 'brand-design' | 'threejs' | 'shopify-store' | 'webflow' | 'wordpress' | 'wordpress-acf';
  /** A preparation course, not one of the three roles. */
  bridge?: boolean;
  title: string;
  summary: string;
  before: string;
  outcomes: string[];
  /** Hours to learn it with practice, from and to. */
  hours: [number, number];
}

export const TRACKS: Track[] = [
  {
    id: 'from-html',
    hours: [40, 60],
    bridge: true,
    title: 'JavaScript',
    summary: 'Why JavaScript still matters in the AI era, then data, APIs, Node, TypeScript and a first server. Made for HTML developers.',
    before: 'You can build a web page with HTML and some CSS. No programming needed.',
    outcomes: [
      'Check and fix code that AI writes',
      'Write functions that work with real data',
      'Call an API and handle waiting and failure',
      'Run your own small server',
    ],
  },
  {
    id: 'wordpress',
    hours: [120, 150],
    title: 'WordPress',
    summary: 'From HTML to WordPress developer: themes, PHP, ACF and SCF, blocks, security and going live.',
    before: 'You can build a page with HTML and CSS. A little JavaScript helps.',
    outcomes: [
      'Turn a static page into a WordPress theme',
      'Model content with post types and custom fields',
      'Build sections and blocks that clients can edit safely',
      'Deploy a secure site and explain it in an interview',
    ],
  },
  {
    id: 'wordpress-acf',
    hours: [60, 80],
    title: 'WordPress with ACF and SCF',
    summary: 'Learn ACF, ACF PRO and SCF properly, add forms, SMTP email and other plugins, and ship a production-ready site.',
    before: 'You know HTML, CSS and some JavaScript. Elementor experience helps.',
    outcomes: [
      'Design field groups that editors understand',
      'Build pages from repeaters and flexible content',
      'Make your own blocks',
      'Set up forms, email, SEO, security and backups',
      'Deploy and hand over a production-ready site',
    ],
  },
  {
    id: 'typescript',
    hours: [20, 30],
    title: 'TypeScript',
    summary: 'Add types to JavaScript: from the basics to generics, utility types and checking real data.',
    before: 'You can write basic JavaScript: variables, functions, arrays and objects.',
    outcomes: [
      'Read and write the types you meet in real projects',
      'Model data so impossible states cannot happen',
      'Use generics and utility types without overdoing them',
      'Check data from outside before trusting it',
    ],
  },
  {
    id: 'front-end',
    hours: [40, 60],
    title: 'Frontend',
    summary: 'Go beyond page building: semantic HTML, accessibility, CSS, the browser, security and speed.',
    before: 'You can build a web page with HTML and some CSS. JavaScript helps from lesson 7.',
    outcomes: [
      'Explain how a page gets from a server to the screen',
      'Build pages that are accessible, responsive and fast',
      'Avoid common security mistakes in the browser',
      'Show a measured project and explain it in an interview',
    ],
  },
  {
    id: 'react',
    hours: [40, 60],
    title: 'React',
    summary: 'Build interfaces from components: state, routing, data, forms, testing and a project to show.',
    before: 'You know HTML and CSS and can write basic JavaScript. Coming from HTML? Take the “JavaScript” course first.',
    outcomes: [
      'Build a screen from components that stay in step with your data',
      'Load, change and check data, including when things fail',
      'Test what users actually do',
      'Show a finished project and explain it in an interview',
    ],
  },
  {
    id: 'nextjs',
    hours: [30, 40],
    title: 'Next.js',
    summary: 'Build full web apps with React: routing, server components, data, caching, forms and deployment.',
    before: 'You know React basics: components, props and state. Take the React course first if not.',
    outcomes: [
      'Structure an app with pages, layouts and dynamic routes',
      'Decide what runs on the server and what runs in the browser',
      'Load, cache and change data safely',
      'Deploy an app and explain your choices',
    ],
  },
  {
    id: 'react-native',
    hours: [40, 60],
    title: 'React Native with Expo',
    summary: 'Build Android and iOS apps with React: components, Tailwind styling, navigation, storage and publishing.',
    before: 'You know JavaScript and React basics. Take the first React lessons if components and state are new.',
    outcomes: [
      'Build screens that work on Android and iOS',
      'Style them with StyleSheet or Tailwind classes',
      'Save data, call APIs and handle no network',
      'Build, submit and explain a finished app',
    ],
  },
  {
    id: 'python',
    hours: [40, 60],
    title: 'Python',
    summary: 'Learn Python from the first line to tests and a web API.',
    before: 'No programming needed, though JavaScript basics will make it quicker.',
    outcomes: [
      'Write clear programs with the right data structures',
      'Organise code into modules, classes and projects',
      'Test your code and check incoming data',
      'Build a small web API you can show',
    ],
  },
  {
    id: 'full-stack',
    hours: [80, 100],
    title: 'Full stack',
    summary: 'Take one app from a web page to a live service: React, Node, PostgreSQL, sign-in, AWS and automation.',
    before: 'You know HTML and CSS and can write basic JavaScript. Coming from HTML? Take the “JavaScript” course first.',
    outcomes: [
      'Build a front end, an API and a database that work together',
      'Let people sign in and see only their own data',
      'Deploy, test and monitor a real service',
      'Show a complete project and explain how a request travels through it',
    ],
  },
  {
    id: 'ai-engineering',
    hours: [60, 80],
    title: 'AI engineering',
    summary: 'Build products on top of language models: prompts, tools, retrieval, agents and the tests that keep them honest.',
    before: 'You can read and write basic JavaScript or TypeScript, and run a script with Node. Coming from HTML? Take the “JavaScript” course first.',
    outcomes: [
      'Call a model from your own code and handle what comes back',
      'Give it tools and your own documents',
      'Measure quality with evals before and after every change',
      'Show a measured capstone project and talk it through in an interview',
    ],
  },
  {
    id: 'fde-engineering',
    hours: [60, 80],
    title: 'Forward deployed engineering',
    summary: 'Work inside a customer’s world: find the real problem, ship something that solves it and leave it running.',
    before: 'You can already build a small working application. The AI engineering course helps, since much FDE work today involves models.',
    outcomes: [
      'Turn a vague request into a scoped first release',
      'Work safely with other people’s data and systems',
      'Hand over work that survives after you leave',
      'Present a real engagement as a case study and handle a case interview',
    ],
  },
  {
    id: 'software-engineering',
    hours: [60, 80],
    title: 'Software engineering',
    summary: 'The foundation under both: code other people can change, tests, debugging, design and shipping.',
    before: 'You have written some code in any language. No computer science degree needed. Coming from HTML? Take the “JavaScript” course first.',
    outcomes: [
      'Work with Git and code review as a team does',
      'Test and debug methodically',
      'Design, ship and look after a small service',
      'Build with React and a database, and prepare for interviews with a capstone',
    ],
  },
  {
    id: 'system-design',
    hours: [40, 60],
    title: 'System design',
    summary: 'Design systems that stay fast and keep working: scale, data, caching, queues and failure.',
    before: 'You have built at least one app with a server and a database. The Full stack course is good preparation.',
    outcomes: [
      'Turn a vague idea into needs, numbers and a simple design',
      'Choose data stores, caches and queues and say what each costs you',
      'Plan for failure so one broken part does not stop everything',
      'Talk through a design clearly in an interview',
    ],
  },
  {
    id: 'ai-javascript',
    hours: [60, 90],
    title: 'AI engineering with JavaScript',
    summary: 'Add AI to web apps with TypeScript: model calls, tools, MCP, the AI SDK, React, Next.js, Astro, retrieval and testing.',
    before: 'You write basic JavaScript. If not, take the JavaScript and TypeScript courses first. React, Next.js and Astro courses help.',
    outcomes: [
      'Call a model safely from your own server',
      'Build a streaming chat screen and route',
      'Let a model use tools, with limits and approvals',
      'Test answers and control cost before launch',
    ],
  },
  {
    id: 'ai-web-design',
    hours: [50, 70],
    title: 'AI-assisted web design',
    summary: 'Take a site from brief to live with Claude Design, Claude Code and Figma, with AI imagery and video, three worked projects and client handover.',
    before: 'You know HTML and CSS. If layout and type are new to you, take the interface design course first.',
    outcomes: [
      'Turn a brief into content and a clear visual direction',
      'Build a site from a design with Claude Code in small, checked steps',
      'Use AI imagery honestly and within its licence',
      'Publish on a domain and hand the site to a client',
    ],
  },
  {
    id: 'figma-web',
    hours: [35, 50],
    title: 'Figma for web developers',
    summary: 'Auto layout, grid, variables, components, prototypes and handoff in Figma, then turn the design into HTML and CSS.',
    before: 'You know HTML and CSS. No Figma experience needed. A free account is enough for most lessons.',
    outcomes: [
      'Lay out responsive screens with auto layout and grid',
      'Build components with variants and variables',
      'Read a design file and hand off your own',
      'Turn a design into accessible HTML and CSS',
    ],
  },
  {
    id: 'brand-design',
    hours: [40, 60],
    title: 'Brand design',
    summary: 'Strategy, naming, creative direction, logo, colour and type, guidelines and client projects.',
    before: 'No design experience needed. The interface design course helps with type and colour.',
    outcomes: [
      'Turn client conversations into a short brand strategy',
      'Design and test a logo and visual identity',
      'Write guidelines and deliver usable files',
      'Run and finish a brand project with a client',
    ],
  },
  {
    id: 'threejs',
    hours: [40, 60],
    title: '3D on the web with Three.js',
    summary: 'Scenes, lights, models, animation and interaction, then make it fast, accessible and ready to publish.',
    before: 'You are comfortable with JavaScript. Take the JavaScript course first if you are not.',
    outcomes: [
      'Build and light a 3D scene that fits any screen',
      'Load models and let people explore them',
      'Keep it fast, with a fallback for everyone',
      'Publish a 3D product page',
    ],
  },
  {
    id: 'shopify-store',
    hours: [40, 60],
    title: 'Headless online stores with Shopify',
    summary: 'Build a Next.js storefront on Shopify: products, variants, cart, checkout and launch.',
    before: 'You know React and some Next.js. Take those courses first if you do not.',
    outcomes: [
      'Query products with the Storefront API and keep tokens secret',
      'Build product pages and a working cart',
      'Send shoppers to Shopify checkout and test the whole path',
      'Launch and hand a store to its owner',
    ],
  },
  {
    id: 'webflow',
    hours: [30, 45],
    title: 'Webflow with AI',
    summary: 'Layout, classes, CMS and publishing in Webflow, plus its AI site builder, code components and AI search.',
    before: 'You know basic HTML and CSS.',
    outcomes: [
      'Build responsive pages with clean classes and a CMS',
      'Use AI tools and check what they produce',
      'Add code components where the canvas is not enough',
      'Publish a site a client can edit',
    ],
  },
  {
    id: 'ui-design',
    hours: [80, 100],
    title: 'Web and digital interface design',
    summary: 'Design screens people can use: layout, type, colour, components, accessibility, Figma and handoff to developers.',
    before: 'No design experience needed. Knowing HTML and CSS helps a lot.',
    outcomes: [
      'Lay out clear screens for phones and desktops',
      'Build accessible components with all their states',
      'Design and prototype a flow in Figma',
      'Show a tested case study in your portfolio',
    ],
  },
  {
    id: 'product-design',
    hours: [40, 50],
    title: 'Product design',
    summary: 'Decide what to build and design it well: research, problems, flows, interface, testing and launch.',
    before: 'No coding needed. HTML knowledge helps when you prototype and hand over.',
    outcomes: [
      'Find real user problems with research',
      'Turn evidence into priorities, flows and prototypes',
      'Test designs and improve them',
      'Present a case study that shows your thinking',
    ],
  },
];

/** Columns follow the order AI, software, forward deployed. */
export const ROLES = ['AI engineering', 'Software engineering', 'Forward deployed engineering'];

export const COMPARISON: { label: string; values: [string, string, string] }[] = [
  {
    label: 'Main job',
    values: ['Make features that run on AI models work reliably', 'Build and look after software that many people use', 'Get a product solving one customer’s real problem'],
  },
  {
    label: 'Works closest with',
    values: ['Product and software teams', 'Other engineers, product and design', 'The customer’s users, managers and IT team'],
  },
  {
    label: 'A typical week',
    values: ['Reading model outputs, changing prompts and tools, running evals', 'Designing, coding, reviewing, fixing and releasing', 'Meetings on site or on calls, then building for what was learned'],
  },
  {
    label: 'Core skills',
    values: ['Prompting, tool use, retrieval, evaluation, cost control', 'Programming, data, system design, testing, operations', 'Coding, data integration, scoping and clear communication'],
  },
  {
    label: 'The hard part',
    values: ['The same input can give different output', 'Keeping a growing system easy to change', 'The request, the data and the access are rarely what was promised'],
  },
  {
    label: 'Done means',
    values: ['It passes the evals at a cost and speed you can afford', 'It is released, tested and someone can maintain it', 'The customer uses it and their number has moved'],
  },
  {
    label: 'Suits you if',
    values: ['You like experiments and measuring results', 'You like building things that last', 'You like people as much as code, and can live with ambiguity'],
  },
];
