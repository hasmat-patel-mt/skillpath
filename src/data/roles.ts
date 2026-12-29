// Jobs each course helps someone apply for. Titles differ between companies, so these are a guide.
// A course alone does not qualify anyone: `needs` says what else employers usually look for.

export interface Role {
  name: string;
  does: string;
  needs: string;
}

const r = (name: string, does: string, needs: string): Role => ({ name, does, needs });

export const ROLES_BY_COURSE: Record<string, Role[]> = {
  'from-html': [
    r('Junior JavaScript developer', 'Adds behaviour to websites and fixes bugs.', 'Small projects on GitHub.'),
    r('UI developer', 'Turns designs into interactive pages.', 'Strong HTML, CSS and accessibility.'),
    r('Web developer', 'Builds and maintains client sites.', 'A portfolio of live sites.'),
  ],
  typescript: [
    r('Front-end developer (TypeScript)', 'Builds typed web interfaces.', 'A framework such as React.'),
    r('Node.js developer', 'Builds APIs and services.', 'Databases and testing.'),
    r('Full stack developer', 'Works on screen and server.', 'A deployed project with sign-in.'),
  ],
  'front-end': [
    r('Front-end developer', 'Builds fast, accessible interfaces.', 'JavaScript and one framework.'),
    r('UI developer', 'Turns designs into components.', 'CSS depth and design awareness.'),
    r('Accessibility specialist', 'Audits and fixes barriers.', 'Knowledge of WCAG and real testing.'),
    r('Web performance developer', 'Finds and fixes slow pages.', 'Before and after measurements.'),
  ],
  react: [
    r('React developer', 'Builds application interfaces.', 'TypeScript and a tested project.'),
    r('Front-end developer', 'Builds web features with a team.', 'Git, APIs and testing.'),
    r('Design system developer', 'Builds shared components.', 'Accessibility and documentation.'),
  ],
  nextjs: [
    r('Next.js developer', 'Builds server-rendered React apps.', 'Good React knowledge.'),
    r('Full stack developer', 'Handles pages, APIs and data.', 'A database and sign-in project.'),
    r('Front-end developer (e-commerce or content)', 'Builds fast, search-friendly sites.', 'Caching and SEO basics.'),
  ],
  'react-native': [
    r('React Native developer', 'Builds Android and iOS apps.', 'An app you can demonstrate.'),
    r('Mobile app developer', 'Maintains and releases apps.', 'Store publishing experience.'),
    r('Cross-platform developer', 'Shares code across web and mobile.', 'React on the web too.'),
  ],
  astro: [
    r('Front-end developer (content sites)', 'Builds marketing, docs and blog sites.', 'Performance and SEO.'),
    r('Jamstack or headless CMS developer', 'Connects a CMS to a fast site.', 'A CMS project, such as with Sanity.'),
    r('Web developer at an agency', 'Delivers client sites.', 'React or another framework helps; fewer jobs ask for Astro alone.'),
  ],
  wordpress: [
    r('WordPress developer', 'Builds themes, plugins and blocks.', 'PHP and security basics.'),
    r('Theme or block developer', 'Creates editable layouts.', 'JavaScript and block tools.'),
    r('Website maintenance specialist', 'Updates, secures and speeds up sites.', 'Hosting and backup practice.'),
    r('Freelance site builder', 'Delivers sites to small businesses.', 'Client communication and examples.'),
  ],
  'wordpress-acf': [
    r('WordPress developer (ACF)', 'Builds custom content that clients can edit.', 'PHP and a full client-style project.'),
    r('Agency WordPress developer', 'Turns designs into maintainable sites.', 'Git and a team workflow.'),
    r('Implementation specialist', 'Sets up sites, forms and email.', 'Testing and handover notes.'),
  ],
  python: [
    r('Junior Python developer', 'Writes scripts and services.', 'Tests and a finished project.'),
    r('Back-end developer', 'Builds APIs.', 'Databases and deployment.'),
    r('Automation developer', 'Removes repetitive work.', 'Real examples of time saved.'),
    r('Data analyst (first step)', 'Cleans and reports on data.', 'SQL and pandas, beyond this course.'),
  ],
  'full-stack': [
    r('Full stack developer', 'Ships features from screen to database.', 'A deployed app with tests.'),
    r('Back-end developer (Node.js)', 'Builds APIs and data layers.', 'PostgreSQL and security.'),
    r('Product engineer', 'Owns a feature with users in mind.', 'Clear examples of decisions you made.'),
  ],
  'system-design': [
    r('Senior developer', 'Designs features and reviews others.', 'Several years of building software.'),
    r('Back-end or platform engineer', 'Keeps services fast and reliable.', 'Experience with live systems.'),
    r('Solutions architect', 'Plans systems with teams and customers.', 'Broad experience and clear writing.'),
  ],
  'software-engineering': [
    r('Junior software developer', 'Builds and fixes features.', 'A tested project and Git history.'),
    r('Full stack developer', 'Works across the application.', 'A database and deployment.'),
    r('QA automation engineer', 'Writes automated tests.', 'Playwright or similar practice.'),
  ],
  'ai-javascript': [
    r('Front-end developer (AI products)', 'Builds chat and assistant interfaces.', 'React, streaming and accessibility.'),
    r('Full stack developer (AI features)', 'Builds screen, server and model calls.', 'A deployed AI feature.'),
    r('AI application engineer', 'Works on retrieval, tools, testing and cost.', 'Test results from your own project.'),
    r('Agent or automation developer', 'Connects models to business tools.', 'Tool use with approvals and limits.'),
    r('Developer advocate or educator', 'Explains and demonstrates AI tools.', 'Writing, talks and examples.'),
  ],
  'ai-engineering': [
    r('AI engineer', 'Builds features on top of models.', 'Software experience and evals.'),
    r('LLM application developer', 'Builds search and assistants.', 'A retrieval project with sources.'),
    r('AI product engineer', 'Takes an idea to a working feature.', 'Product judgement and cost awareness.'),
  ],
  'fde-engineering': [
    r('Forward deployed engineer', 'Builds with customers on their systems.', 'Experience shipping software; rarely a first job.'),
    r('Solutions engineer', 'Shows and adapts a product for customers.', 'Communication and demos.'),
    r('Implementation engineer', 'Integrates and configures software.', 'APIs and data handling.'),
  ],
  'ai-web-design': [
    r('Web designer and builder', 'Takes small sites from brief to live.', 'A portfolio of live sites.'),
    r('Design engineer', 'Works across design and front-end code.', 'Strong code and design examples.'),
    r('UI developer', 'Turns designs into working pages.', 'CSS, JavaScript and accessibility.'),
    r('Freelance website specialist', 'Delivers and maintains sites for businesses.', 'Client communication and clear scopes.'),
  ],
  'figma-web': [
    r('UI developer', 'Builds interfaces from design files.', 'HTML, CSS, JavaScript and accessibility.'),
    r('Design engineer', 'Works in both the design file and the code.', 'Examples of each side.'),
    r('Design system developer', 'Keeps components matched in Figma and code.', 'A component library you built.'),
    r('Front-end developer', 'Works closely with designers.', 'A framework and a portfolio.'),
  ],
  'brand-design': [
    r('Brand designer', 'Creates identities and their rules.', 'A portfolio of identity case studies.'),
    r('Visual designer', 'Designs campaigns, pages and graphics.', 'Strong type, colour and layout.'),
    r('Web and brand freelancer', 'Delivers identity and website together.', 'Client communication and clear scopes.'),
  ],
  threejs: [
    r('Creative developer', 'Builds interactive and animated sites.', 'Published demos that load fast.'),
    r('Front-end developer (3D)', 'Adds product viewers and 3D sections.', 'Strong JavaScript and performance work.'),
    r('WebGL developer', 'Builds 3D tools and experiences.', 'Shader and maths skills beyond this course.'),
  ],
  'shopify-store': [
    r('Shopify developer', 'Builds and maintains online stores.', 'Theme knowledge as well as headless.'),
    r('Front-end developer (e-commerce)', 'Improves product and cart pages.', 'React and a working store to show.'),
    r('Headless commerce developer', 'Builds custom storefronts on commerce APIs.', 'Next.js, GraphQL and testing.'),
  ],
  webflow: [
    r('Webflow developer', 'Builds marketing and content sites.', 'Live sites with clean classes and a CMS.'),
    r('Web designer', 'Designs and builds sites for clients.', 'Design skill and a portfolio.'),
    r('Website specialist', 'Keeps a company site current and fast.', 'Content, SEO and accessibility habits.'),
  ],
  'ui-design': [
    r('Web and digital interface designer', 'Designs screens and interactions.', 'A portfolio with case studies.'),
    r('UI designer', 'Designs visuals and components.', 'Figma and accessibility.'),
    r('UI developer', 'Designs and codes components.', 'HTML, CSS and JavaScript.'),
    r('Design system designer', 'Keeps products consistent.', 'Tokens, components and documentation.'),
  ],
  'product-design': [
    r('Product designer', 'Researches, decides and designs.', 'Case studies showing outcomes.'),
    r('UX designer', 'Shapes flows and structure.', 'Research and testing examples.'),
    r('UX researcher (first step)', 'Studies how people work.', 'Deeper research practice.'),
  ],
};

// Job titles to type into a job site's search box, 5 to 10 per course. Gathered December 2026.
const k = (list: string) => list.split(', ');

export const KEYWORDS: Record<string, string[]> = {
  'from-html': k('JavaScript Developer, Junior Web Developer, Web Developer, UI Developer, Frontend Developer, Web Application Developer'),
  typescript: k('TypeScript Developer, TypeScript Engineer, Frontend Engineer, Node.js Developer, Full Stack TypeScript Developer, Software Engineer (TypeScript)'),
  'front-end': k('Front End Developer, Front End Engineer, UI Developer, UI Engineer, Web Developer, Web Application Developer, Accessibility Specialist'),
  react: k('React Developer, React Engineer, ReactJS Developer, Front End Developer (React), UI Engineer, JavaScript Developer, Design System Engineer'),
  nextjs: k('Next.js Developer, React/Next.js Engineer, Full Stack Next.js Developer, Full Stack Developer (React), Front End Engineer, JavaScript Developer'),
  'react-native': k('React Native Developer, React Native Engineer, Mobile App Developer, Mobile Engineer, Cross-Platform Developer, iOS/Android Developer (React Native)'),
  astro: k('Astro Developer, Front End Developer, Web Developer, Jamstack Developer, Headless CMS Developer, Technical SEO Developer'),
  wordpress: k('WordPress Developer, Full Stack WordPress Developer, WordPress Backend Developer, WordPress Theme Developer, WooCommerce Developer, PHP Developer, Elementor Developer, Web Developer (WordPress)'),
  'wordpress-acf': k('WordPress Developer (ACF), Custom WordPress Theme Developer, Gutenberg Block Developer, WordPress Front End Developer, Agency Web Developer, WordPress Implementation Specialist'),
  python: k('Python Developer, Junior Python Developer, Backend Developer (Python), Django Developer, FastAPI Developer, Automation Engineer, Software Engineer (Python)'),
  'full-stack': k('Full Stack Developer, Full Stack Engineer, Back End Developer, Node.js Developer, Product Engineer, Web Application Engineer, Full Stack JavaScript Developer'),
  'system-design': k('Senior Software Engineer, Backend Engineer, Platform Engineer, Solutions Architect, Software Architect, Site Reliability Engineer, Staff Engineer'),
  'software-engineering': k('Software Engineer, Software Developer, Junior Software Engineer, Application Developer, Full Stack Developer, QA Automation Engineer, SDET'),
  'ai-javascript': k('AI Engineer, Full Stack AI Engineer, Generative AI Developer, LLM Engineer, Applied AI Engineer, AI Agent Developer, AI Front End Engineer, TypeScript AI Engineer'),
  'ai-engineering': k('AI Engineer, Applied AI Engineer, Generative AI Engineer, LLM Engineer, RAG Engineer, AI Agent Engineer, AI Software Engineer, AI Evaluation Engineer'),
  'fde-engineering': k('Forward Deployed Engineer, Forward Deployed AI Engineer, AI Solutions Engineer, Solutions Engineer, Deployment Engineer, Customer Engineer, AI Technical Consultant, Field Engineer'),
  'ai-web-design': k('Web Designer, Website Designer, Web Designer/Developer, Design Engineer, UI Developer, Front End Developer, Landing Page Designer, AI Web Designer'),
  'figma-web': k('UI Developer, UI Engineer, Design Engineer, UX Engineer, Design System Developer, Front End Developer, Web Developer'),
  'brand-design': k('Brand Designer, Visual Designer, Graphic Designer, Identity Designer, Logo Designer, Junior Brand Designer, Web and Brand Designer'),
  threejs: k('Creative Developer, Three.js Developer, WebGL Developer, Front End Developer (Three.js), Interactive Developer, Creative Technologist'),
  'shopify-store': k('Shopify Developer, Shopify Theme Developer, Headless Commerce Developer, E-commerce Developer, Front End Developer (E-commerce), Next.js Developer'),
  webflow: k('Webflow Developer, Webflow Designer, No-Code Developer, Web Designer, Marketing Web Developer, Website Specialist'),
  'ui-design': k('UI Designer, Web Designer, Interface Designer, UI/UX Designer, Visual Designer, Interaction Designer, Design System Designer, UX Engineer, UI Developer'),
  'product-design': k('Product Designer, Senior Product Designer, UX Designer, UI/UX Designer, UX Researcher, Interaction Designer, UX Engineer'),
};
