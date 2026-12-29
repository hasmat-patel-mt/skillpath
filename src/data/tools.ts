// Tools and libraries shown on each course page. Checked December 2026; links go to official sites.
// `core`: learn it during the course. Without it: add it when a project needs it.

export interface Tool {
  name: string;
  use: string;
  url: string;
  core: boolean;
}

const list = (rows: [string, string, string][], extra: [string, string, string][]): Tool[] => [
  ...rows.map(([name, use, url]) => ({ name, use, url, core: true })),
  ...extra.map(([name, use, url]) => ({ name, use, url, core: false })),
];

const git: [string, string, string] = ['Git', 'Save versions of your code and work with others.', 'https://git-scm.com/doc'];
const vite: [string, string, string] = ['Vite', 'Creates the project, runs it locally and builds it.', 'https://vite.dev/guide/'];
const node: [string, string, string] = ['Node.js and npm', 'Run JavaScript outside the browser and install packages.', 'https://nodejs.org/en/learn'];
const ts: [string, string, string] = ['TypeScript', 'Catches type mistakes before you run the code.', 'https://www.typescriptlang.org/docs/'];
const vitest: [string, string, string] = ['Vitest', 'Fast tests for your functions and components.', 'https://vitest.dev/guide/'];
const playwright: [string, string, string] = ['Playwright', 'Tests the whole app in a real browser.', 'https://playwright.dev/docs/intro'];
const eslint: [string, string, string] = ['ESLint', 'Points out likely bugs and bad habits.', 'https://eslint.org/docs/latest/'];
const prettier: [string, string, string] = ['Prettier', 'Formats your code the same way every time.', 'https://prettier.io/docs/'];
const tailwind: [string, string, string] = ['Tailwind CSS', 'Style with small classes in your markup.', 'https://tailwindcss.com/docs'];
const zod: [string, string, string] = ['Zod', 'Checks that data from forms and APIs has the right shape.', 'https://zod.dev/'];
const query: [string, string, string] = ['TanStack Query', 'Fetches server data and handles caching, loading and errors.', 'https://tanstack.com/query/latest/docs/framework/react/overview'];
const zustand: [string, string, string] = ['Zustand', 'Small store for state many screens share.', 'https://zustand.docs.pmnd.rs/'];
const docker: [string, string, string] = ['Docker', 'Runs your app the same way on every machine.', 'https://docs.docker.com/get-started/'];
const actions: [string, string, string] = ['GitHub Actions', 'Runs tests and deployment on every push.', 'https://docs.github.com/en/actions'];
const postgres: [string, string, string] = ['PostgreSQL', 'The relational database to learn first.', 'https://www.postgresql.org/docs/current/tutorial.html'];
const redis: [string, string, string] = ['Redis', 'Very fast store for caching, sessions and queues.', 'https://redis.io/docs/latest/'];
const fastapi: [string, string, string] = ['FastAPI', 'Builds web APIs with automatic documentation.', 'https://fastapi.tiangolo.com/'];

export const TOOLS: Record<string, Tool[]> = {
  'from-html': list(
    [node, git, ['Browser DevTools', 'Inspect pages, read errors and watch network requests.', 'https://developer.chrome.com/docs/devtools'], ts, ['Express', 'A simple way to write your first server.', 'https://expressjs.com/']],
    [['Axios', 'HTTP requests with extra features. The built-in fetch is often enough.', 'https://axios-http.com/docs/intro'], zod, prettier],
  ),
  typescript: list(
    [ts, node, ['tsconfig reference', 'Every compiler setting explained.', 'https://www.typescriptlang.org/tsconfig/'], eslint, ['typescript-eslint', 'Lint rules that understand your types.', 'https://typescript-eslint.io/getting-started/']],
    [zod, prettier, vitest],
  ),
  'front-end': list(
    [git, vite, ['MDN Web Docs', 'The reference for HTML, CSS and JavaScript.', 'https://developer.mozilla.org/en-US/'], ['Lighthouse', 'Measures speed, accessibility and SEO.', 'https://developer.chrome.com/docs/lighthouse/overview'], eslint, prettier],
    [tailwind, ['Sass', 'Variables, nesting and mixins for CSS.', 'https://sass-lang.com/documentation/'], playwright, ['axe DevTools', 'Finds accessibility problems.', 'https://www.deque.com/axe/devtools/']],
  ),
  react: list(
    [vite, ['React Router', 'Pages and navigation inside a React app.', 'https://reactrouter.com/home'], query, ['React Hook Form', 'Forms with validation and little code.', 'https://react-hook-form.com/get-started'], zod, ['React Testing Library', 'Tests components the way a person uses them.', 'https://testing-library.com/docs/react-testing-library/intro/'], vitest],
    [['Axios', 'HTTP requests with shared settings and interceptors. fetch is often enough.', 'https://axios-http.com/docs/intro'], ['Redux Toolkit', 'State for large apps and teams already using Redux.', 'https://redux-toolkit.js.org/introduction/getting-started'], zustand, tailwind, ['shadcn/ui', 'Ready components you copy into your project and own.', 'https://ui.shadcn.com/docs']],
  ),
  nextjs: list(
    [['Next.js', 'React framework with routing, server rendering and APIs.', 'https://nextjs.org/docs'], ts, tailwind, zod, ['Auth.js', 'Sign-in with providers and sessions.', 'https://authjs.dev/']],
    [['Prisma', 'Reads and writes your database with typed queries.', 'https://www.prisma.io/docs'], ['Drizzle ORM', 'A lighter, SQL-like alternative to Prisma.', 'https://orm.drizzle.team/docs/overview'], vitest, playwright, ['Vercel', 'Hosting made for Next.js.', 'https://vercel.com/docs']],
  ),
  'react-native': list(
    [['Expo', 'The recommended way to start and run a React Native app.', 'https://docs.expo.dev/'], ['Expo Router', 'Screens and navigation from your file names.', 'https://docs.expo.dev/router/introduction/'], ['Async Storage', 'Saves small amounts of data on the phone.', 'https://docs.expo.dev/versions/latest/sdk/async-storage/'], ['SecureStore', 'Keeps tokens and secrets safe.', 'https://docs.expo.dev/versions/latest/sdk/securestore/'], query, ['EAS', 'Builds the app and sends it to the stores.', 'https://docs.expo.dev/eas/']],
    [zustand, ['NativeWind', 'Tailwind classes in React Native.', 'https://www.nativewind.dev/'], ['Reanimated', 'Smooth animations.', 'https://docs.swmansion.com/react-native-reanimated/'], ['React Native Testing Library', 'Tests your screens.', 'https://callstack.github.io/react-native-testing-library/']],
  ),
  wordpress: list(
    [['wp-env', 'A local WordPress from one command (needs Docker).', 'https://developer.wordpress.org/block-editor/reference-guides/packages/packages-env/'], ['WP-CLI', 'Manage WordPress from the command line.', 'https://wp-cli.org/'], ['Query Monitor', 'Shows queries, hooks and errors. Use on local or staging.', 'https://wordpress.org/plugins/query-monitor/'], ['@wordpress/scripts', 'Builds the JavaScript and CSS for blocks.', 'https://developer.wordpress.org/block-editor/reference-guides/packages/packages-scripts/'], ['Secure Custom Fields', 'Custom fields, free from WordPress.org.', 'https://wordpress.org/plugins/secure-custom-fields/'], git],
    [['ACF', 'The original custom fields plugin, with a paid PRO version.', 'https://www.advancedcustomfields.com/resources/'], ['WordPress Coding Standards', 'Checks PHP with PHPCS.', 'https://github.com/WordPress/WordPress-Coding-Standards'], ['Elementor', 'Visual page builder many clients use.', 'https://developers.elementor.com/']],
  ),
  'wordpress-acf': list(
    [['ACF', 'Fields, repeaters, flexible content and blocks.', 'https://www.advancedcustomfields.com/resources/'], ['Secure Custom Fields', 'The free fields plugin from WordPress.org.', 'https://wordpress.org/plugins/secure-custom-fields/'], ['Contact Form 7', 'A simple, free contact form.', 'https://contactform7.com/docs/'], ['WP Mail SMTP', 'Sends site email reliably.', 'https://wordpress.org/plugins/wp-mail-smtp/'], ['Query Monitor', 'Finds slow queries and errors.', 'https://wordpress.org/plugins/query-monitor/']],
    [['Yoast SEO', 'Titles, descriptions and sitemaps.', 'https://wordpress.org/plugins/wordpress-seo/'], ['Wordfence', 'Firewall and malware scanning.', 'https://wordpress.org/plugins/wordfence/'], ['UpdraftPlus', 'Backups and restore.', 'https://wordpress.org/plugins/updraftplus/']],
  ),
  python: list(
    [['uv', 'Installs Python, packages and virtual environments.', 'https://docs.astral.sh/uv/'], ['Ruff', 'Lints and formats code very quickly.', 'https://docs.astral.sh/ruff/'], ['pytest', 'Writes and runs tests.', 'https://docs.pytest.org/'], fastapi, ['Pydantic', 'Validates data using type hints.', 'https://docs.pydantic.dev/'], git],
    [['SQLAlchemy', 'Works with databases from Python.', 'https://docs.sqlalchemy.org/'], ['Requests', 'Calls other APIs.', 'https://requests.readthedocs.io/'], ['pandas', 'Analyses tables of data.', 'https://pandas.pydata.org/docs/']],
  ),
  'full-stack': list(
    [git, node, ['React', 'The front end of your app.', 'https://react.dev/learn'], ['Express', 'The REST API server.', 'https://expressjs.com/'], postgres, redis, docker, actions],
    [['Prisma', 'Typed database queries and migrations.', 'https://www.prisma.io/docs'], ['AWS', 'Where the course deploys the app.', 'https://docs.aws.amazon.com/'], zod, playwright],
  ),
  'system-design': list(
    [postgres, redis, ['NGINX', 'Web server, reverse proxy and load balancer.', 'https://nginx.org/en/docs/'], docker, ['Mermaid', 'Draws architecture diagrams from text.', 'https://mermaid.js.org/']],
    [['Apache Kafka', 'Moves large streams of events between services.', 'https://kafka.apache.org/documentation/'], ['RabbitMQ', 'Message queue for background jobs.', 'https://www.rabbitmq.com/docs'], ['Grafana', 'Dashboards and alerts.', 'https://grafana.com/docs/'], ['k6', 'Load testing.', 'https://grafana.com/docs/k6/latest/']],
  ),
  'software-engineering': list(
    [git, ['GitHub', 'Code review and pull requests.', 'https://docs.github.com/en/get-started'], vite, ['React', 'The component framework used in the course.', 'https://react.dev/learn'], postgres, vitest],
    [playwright, docker, actions, eslint, ['Sentry', 'Reports errors from the live app.', 'https://docs.sentry.io/']],
  ),
  'ai-engineering': list(
    [['Claude API', 'Call Claude models from your code.', 'https://docs.claude.com/'], ['OpenAI API', 'Another major model provider.', 'https://developers.openai.com/api/docs'], ['AI SDK', 'One TypeScript interface for many model providers.', 'https://ai-sdk.dev/docs/introduction'], ['pgvector', 'Vector search inside PostgreSQL.', 'https://github.com/pgvector/pgvector'], ['Model Context Protocol', 'A standard way to connect models to tools.', 'https://modelcontextprotocol.io/'], ['promptfoo', 'Tests prompts and models with evals.', 'https://www.promptfoo.dev/docs/intro/']],
    [['Hugging Face', 'Open models and datasets.', 'https://huggingface.co/docs'], ['Ollama', 'Runs open models on your own computer.', 'https://docs.ollama.com/'], ['LangGraph', 'Long-running, multi-step agents.', 'https://docs.langchain.com/oss/python/langgraph/overview'], ['Langfuse', 'Traces requests, cost and quality.', 'https://langfuse.com/docs']],
  ),
  'fde-engineering': list(
    [git, ['Python', 'Quick scripts for a customer’s data.', 'https://docs.python.org/3/tutorial/'], fastapi, postgres, docker, ['Linux command line', 'Work on a customer’s server.', 'https://ubuntu.com/tutorials/command-line-for-beginners']],
    [['Terraform', 'Creates cloud infrastructure from code.', 'https://developer.hashicorp.com/terraform/docs'], ['pandas', 'Cleans messy data.', 'https://pandas.pydata.org/docs/'], ['Claude API', 'Adds AI features to the tool you build.', 'https://docs.claude.com/'], ['Metabase', 'Dashboards a customer can read.', 'https://www.metabase.com/docs/latest/']],
  ),
  'ai-javascript': list(
    [node, ts, ['Claude SDK for TypeScript', 'Call Claude models from your server.', 'https://platform.claude.com/docs/en/api/sdks/typescript'], ['AI SDK', 'One interface for many providers, with chat hooks.', 'https://ai-sdk.dev/docs/introduction'], zod, ['Model Context Protocol', 'Connect models to tools and data.', 'https://modelcontextprotocol.io/'], ['promptfoo', 'Tests prompts and models.', 'https://www.promptfoo.dev/docs/intro/']],
    [['React', 'For chat interfaces.', 'https://react.dev/learn'], ['Next.js', 'Routes and pages in one project.', 'https://nextjs.org/docs'], ['Astro', 'Content sites with a few AI endpoints.', 'https://docs.astro.build/'], ['Mastra', 'Agents and workflows in TypeScript.', 'https://mastra.ai/docs'], ['LangChain.js', 'A large set of integrations.', 'https://docs.langchain.com/oss/javascript/langchain/overview'], ['pgvector', 'Vector search inside PostgreSQL.', 'https://github.com/pgvector/pgvector'], ['OpenAI API', 'Another major model provider.', 'https://developers.openai.com/api/docs']],
  ),
  'ai-web-design': list(
    [['Claude Design', 'Drafts screens and prototypes from a description.', 'https://support.claude.com/en/articles/14604416-get-started-with-claude-design'], ['Claude Code', 'Builds and edits the site in your project.', 'https://code.claude.com/docs/en/quickstart'], ['Figma', 'Design and refine screens.', 'https://help.figma.com/'], ['Figma MCP server', 'Lets Claude read your Figma frames.', 'https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/'], git, ['Browser DevTools', 'Check layout, errors and speed.', 'https://developer.chrome.com/docs/devtools']],
    [['Magnific', 'AI images and image improvement. Check the licence.', 'https://www.magnific.com/ai/docs/ai-content-and-copyright'], ['Astro', 'A good fit for content sites.', 'https://docs.astro.build/'], ['Vercel', 'Hosting with preview addresses.', 'https://vercel.com/docs'], ['Netlify', 'Another simple host.', 'https://docs.netlify.com/'], ['Lighthouse', 'Measures speed and accessibility.', 'https://developer.chrome.com/docs/lighthouse/overview'], ['WCAG 2.2', 'The accessibility standard.', 'https://www.w3.org/TR/WCAG22/']],
  ),
  'figma-web': list(
    [['Figma', 'Design, components and prototypes.', 'https://help.figma.com/'], ['Auto layout guide', 'The official reference for layout settings.', 'https://help.figma.com/hc/en-us/articles/360040451373'], ['Variables guide', 'Named values, collections and modes.', 'https://help.figma.com/hc/en-us/articles/14506821864087'], ['Browser DevTools', 'Compare the built page with the design.', 'https://developer.chrome.com/docs/devtools'], ['Contrast checker', 'Tests whether text colours are readable.', 'https://webaim.org/resources/contrastchecker/'], ['Iconoir', 'Free open-source icons.', 'https://iconoir.com/']],
    [['Dev Mode guide', 'Inspect designs on paid plans.', 'https://help.figma.com/hc/en-us/articles/15023124644247'], ['Figma MCP server', 'Lets AI tools read your frames.', 'https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/'], ['Claude Code', 'Builds pages from a design. Check what it writes.', 'https://code.claude.com/docs/en/quickstart'], ['Storybook', 'Shows built components with their states.', 'https://storybook.js.org/docs']],
  ),
  'brand-design': list(
    [['Figma', 'Draw logos and build the identity.', 'https://help.figma.com/'], ['WIPO Global Brand Database', 'Search for existing trademarks. Not legal advice.', 'https://branddb.wipo.int/'], ['Google Fonts', 'Fonts with open licences.', 'https://fonts.google.com/'], ['Contrast checker', 'Tests whether text colours are readable.', 'https://webaim.org/resources/contrastchecker/']],
    [['Inkscape', 'A free vector drawing program.', 'https://inkscape.org/'], ['Adobe Illustrator', 'A widely used vector program.', 'https://www.adobe.com/products/illustrator.html'], ['Behance', 'Study identity case studies.', 'https://www.behance.net/']],
  ),
  threejs: list(
    [['Three.js documentation', 'The reference for every class.', 'https://threejs.org/docs/'], ['Three.js examples', 'Working demos to study.', 'https://threejs.org/examples/'], vite, ['glTF', 'The file format for models on the web.', 'https://www.khronos.org/gltf/'], ['Browser DevTools', 'Measure speed and memory.', 'https://developer.chrome.com/docs/devtools']],
    [['React Three Fiber', 'Three.js as React components.', 'https://r3f.docs.pmnd.rs/getting-started/introduction'], ['Blender', 'Free 3D modelling program.', 'https://www.blender.org/'], ['Poly Haven', 'Free models and textures.', 'https://polyhaven.com/']],
  ),
  'shopify-store': list(
    [['Storefront API', 'Products, carts and checkout addresses.', 'https://shopify.dev/docs/api/storefront'], ['Development stores', 'A safe store to build against.', 'https://shopify.dev/docs/apps/build/dev-dashboard/development-stores'], ['Next.js', 'The front end of the store.', 'https://nextjs.org/docs'], ts, ['Vercel', 'Hosting with preview addresses.', 'https://vercel.com/docs']],
    [['Shopify CLI', 'Create stores and tools from the terminal.', 'https://shopify.dev/docs/api/shopify-cli'], ['GraphQL', 'The query language the API uses.', 'https://graphql.org/learn/'], ['Hydrogen', 'Shopify’s own React option for headless stores.', 'https://hydrogen.shopify.dev/']],
  ),
  webflow: list(
    [['Webflow University', 'Official lessons and guides.', 'https://university.webflow.com/'], ['Code components', 'Use React components in Webflow.', 'https://developers.webflow.com/code-components/introduction'], ['Figma', 'Design before you build.', 'https://help.figma.com/'], ['Browser DevTools', 'Check the published page.', 'https://developer.chrome.com/docs/devtools']],
    [['Lighthouse', 'Measures speed and accessibility.', 'https://developer.chrome.com/docs/lighthouse/overview'], ['GSAP', 'Animation library.', 'https://gsap.com/docs/v3/']],
  ),
  'ui-design': list(
    [['Figma', 'Design screens, components and prototypes.', 'https://help.figma.com/'], ['WCAG 2.2', 'The accessibility standard to design against.', 'https://www.w3.org/TR/WCAG22/'], ['Contrast checker', 'Tests whether text colours are readable.', 'https://webaim.org/resources/contrastchecker/'], ['Iconoir', 'Free open-source icons.', 'https://iconoir.com/'], ['Google Fonts', 'Free web fonts.', 'https://fonts.google.com/'], ['Browser DevTools', 'Check your design in a real browser.', 'https://developer.chrome.com/docs/devtools']],
    [['Penpot', 'An open-source design tool.', 'https://penpot.app/'], ['Material Design', 'Google’s design system to study.', 'https://m3.material.io/'], ['Apple Human Interface Guidelines', 'Guidance for Apple platforms.', 'https://developer.apple.com/design/human-interface-guidelines'], ['Storybook', 'Shows built components with their states.', 'https://storybook.js.org/docs'], ['Laws of UX', 'Short explanations of design principles.', 'https://lawsofux.com/']],
  ),
  'product-design': list(
    [['Figma', 'Wireframes, prototypes and design systems.', 'https://help.figma.com/'], ['FigJam', 'Whiteboard for research and flows.', 'https://www.figma.com/figjam/'], ['WCAG', 'The accessibility standard to design against.', 'https://www.w3.org/WAI/standards-guidelines/wcag/'], ['Laws of UX', 'Short explanations of design principles.', 'https://lawsofux.com/']],
    [['Maze', 'Remote testing of prototypes.', 'https://maze.co/'], ['Hotjar', 'Heatmaps and recordings from a live site.', 'https://www.hotjar.com/'], ['Storybook', 'Shows components with their states.', 'https://storybook.js.org/docs'], ['Iconoir', 'Free open-source icons.', 'https://iconoir.com/']],
  ),
  astro: list(
    [['Astro', 'The framework itself.', 'https://docs.astro.build/'], node, ['Content collections', 'Typed Markdown and data for your pages.', 'https://docs.astro.build/en/guides/content-collections/'], ts, ['Sanity', 'The headless CMS used in the course.', 'https://www.sanity.io/docs']],
    [tailwind, ['MDX', 'Components inside Markdown.', 'https://docs.astro.build/en/guides/integrations-guide/mdx/'], ['React in Astro', 'Interactive islands where a page needs them.', 'https://docs.astro.build/en/guides/integrations-guide/react/'], ['astro-icon', 'Icons as components.', 'https://www.astroicon.dev/']],
  ),
};
