import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'dev.kashifnaeem@gmail.com',
    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi Kashif, I am reaching out to you because...',
    oldPortfolio: '',
    upworkProfile: '',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/kash-if-Naeem' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/kashifnaeem-dev/' },
    // Add more links as needed
];

export const MY_STACK = {
    frontend: [
        { name: 'JavaScript', icon: '/logo/js.png' },
        { name: 'TypeScript', icon: '/logo/ts.png' },
        { name: 'React', icon: '/logo/react.png' },
        { name: 'Next.js', icon: '/logo/next.png' },
        { name: 'Svelte', icon: '/logo/svelte.svg' },
        { name: 'SvelteKit', icon: '/logo/svelte.svg' },
        { name: 'Angular', icon: '/logo/angular2.png' },
        { name: 'Tailwind CSS', icon: '/logo/tailwind.png' },
        { name: 'Bootstrap', icon: '/logo/bootstrap.svg' },
        { name: 'HTML', icon: '/logo/html.jpg' },
        { name: 'CSS', icon: '/logo/css3.png' },
    ],
    mobile: [
        { name: 'Flutter', icon: '/logo/flutter.svg' },
        { name: 'Dart', icon: '/logo/dart.svg' },
    ],
    backend: [
        { name: 'C#', icon: '/logo/csharp.png' },
        { name: '.NET', icon: '/logo/dotnet.png' },
        { name: 'Node.js', icon: '/logo/node.png' },
        { name: 'Express.js', icon: '/logo/express.png' },
        { name: 'GraphQL', icon: '/logo/graphql.svg' },
        { name: 'Zod', icon: '/logo/zod.svg' },
    ],
    database: [
        { name: 'SQL Server', icon: '/logo/microsoftsqlserver.svg' },
        { name: 'MySQL', icon: '/logo/mysql.svg' },
        { name: 'MongoDB', icon: '/logo/mongodb.svg' },
        { name: 'Prisma', icon: '/logo/prisma.png' },
        { name: 'Supabase', icon: '/logo/supabase.svg' },
        { name: 'PostgreSQL', icon: '/logo/postgreSQL.png' },
    ],
    Testing: [
        { name: 'Cypress', icon: '/logo/cypress.svg' },
        { name: 'Vitest', icon: '/logo/vitest.svg' },
        { name: 'Playwright', icon: '/logo/playwright.svg' },
        { name: 'Jasmine', icon: '/logo/jasmine.svg' },
        { name: 'Selenium', icon: '/logo/selenium.png' },
        { name: 'Mocha', icon: '/logo/mocha.png' },
        { name: 'Chai', icon: '/logo/chai.png' },
    ],
    tools: [
        { name: 'Git', icon: '/logo/git.png' },
        { name: 'Azure DevOps', icon: '/logo/azure.jpeg' },
        { name: 'Vercel', icon: '/logo/vercel.svg' },
        { name: 'Vite', icon: '/logo/vite.svg' },
        { name: 'pnpm', icon: '/logo/pnpm.svg' },
        { name: 'GitHub Actions', icon: '/logo/githubactions.svg' },
        { name: 'Docker', icon: '/logo/docker.svg' },
        { name: 'New Relic', icon: '/logo/newrelic.svg' },
        { name: 'Postman', icon: '/logo/postman.png' },
        { name: 'GitHub Copilot', icon: '/logo/github-copilot.png' },
        { name: 'Claude AI', icon: '/logo/claudeai.png' },
        { name: 'ChatGPT', icon: '/logo/chatgpt.png' },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'Orrick',
        slug: 'orrick',
        liveUrl: '',
        sourceCode: '',
        year: 2026,
        description: `
      A central platform for non-profit organizations to store and view data about the individuals they serve. This is the modern version of empowOR, currently in progress.<br/><br/>

      Key Features:<br/>
      <ul>
        <li>🗂️ Central Records: One place for NPOs to store and view individual data</li>
        <li>🔄 Modernized Experience: Rebuilt from the legacy empowOR platform</li>
      </ul><br/>

      Technical Highlights:
      <ul>
        <li>Angular frontend</li>
        <li>.NET backend</li>
      </ul>
      `,
        role: `
      Developer (in progress)<br/>
      Building the Angular frontend and .NET backend as the modern successor to empowOR.
      `,
        techStack: ['Angular', '.NET', 'TypeScript'],
        thumbnail: '',
        longThumbnail: '',
        images: [],
    },

    {
        title: 'empowOR',
        slug: 'empowor',
        liveUrl: '',
        sourceCode: '',
        year: 2026,
        description: `
      A legacy central platform for non-profit organizations to store and view data about the individuals they serve.<br/><br/>

      Key Features:<br/>
      <ul>
        <li>🗂️ Central Records: One place for NPOs to store and view individual data</li>
        <li>🏢 Multi-Organization: Supports multiple non-profit organizations</li>
      </ul><br/>

      Technical Highlights:
      <ul>
        <li>ASP.NET Web Forms with Telerik RadControls</li>
        <li>SQL Server database</li>
      </ul>
      `,
        role: `
      Developer<br/>
      Worked on the legacy Web Forms platform, and is now carrying its functionality into Orrick.
      `,
        techStack: ['ASP.NET Web Forms', 'Telerik RadControls', 'C#', 'SQL Server'],
        thumbnail: '',
        longThumbnail: '',
        images: [],
    },

    {
        title: 'Danial Medicine Center',
        slug: 'danial-medicine-center',
        liveUrl: 'https://danialmedicinecenter.com',
        sourceCode: 'https://github.com/kash-if-Naeem/DMC',
        year: 2026,
        description: `
      Corporate website for Danial Medicine Center, a pharmaceutical and medical distributor in Toba Tek Singh, Punjab, Pakistan, founded in 2007.<br/><br/>

      Key Features:<br/>
      <ul>
        <li>💊 Services: Pharmaceuticals, medical consumables, cold chain logistics, and bulk institutional supply</li>
        <li>🤝 Partners & Team: Partner pharma companies and sales team pages</li>
        <li>🏭 Facility Showcase: Warehouse and office photos</li>
        <li>📍 Office Map: Interactive location map with click-to-call contact options</li>
        <li>🔎 SEO: Metadata, Open Graph, sitemap, robots, and structured data for local business</li>
      </ul><br/>

      Technical Highlights:
      <ul>
        <li>Static export with Next.js 14 (App Router), so it deploys to any static host</li>
        <li>Tailwind CSS design system with brand colors and Inter font via next/font</li>
        <li>react-leaflet with OpenStreetMap, no API key required</li>
      </ul>
      `,
        role: `
      Frontend Developer<br/>
      Built the site and its SEO setup, from page design to structured data.
      `,
        techStack: [
            'Next.js 14',
            'React',
            'TypeScript',
            'Tailwind CSS',
            'react-leaflet',
            'Lucide Icons',
        ],
        thumbnail: '/projects/dmc-1.png',
        longThumbnail: '/projects/dmc-2.png',
        images: ['/projects/dmc-1.png', '/projects/dmc-2.png'],
    },

    {
        title: 'Kitpulse Finance Calculators',
        slug: 'kitpulse',
        liveUrl: 'https://kitpulse.net',
        sourceCode: '',
        year: 2026,
        description: `
      A collection of 26 financial calculators aimed at underserved long-tail questions, such as freelancer tax, solo 401(k) vs SEP IRA, and debt payoff. Every calculator loads with example numbers, and results can be shared by URL or compared side by side.<br/><br/>

      Key Features:<br/>
      <ul>
        <li>🧮 26 Calculators: Freelancer and side-hustle tax, retirement, mortgage, debt, and more</li>
        <li>⚡ Instant Results: Pre-filled inputs show a real result on first load</li>
        <li>🔗 Shareable URLs: Inputs sync to query parameters</li>
        <li>⚖️ Comparisons: Side-by-side scenario comparison and saved scenarios in localStorage</li>
        <li>♿ Accessible: Inline validation with human-readable error messages</li>
      </ul><br/>

      Technical Highlights:
      <ul>
        <li>Static export with Next.js (App Router) and Tailwind CSS</li>
        <li>One shared calculator engine and registry, so every page has the same quality</li>
        <li>Vitest test suites for each calculator's math</li>
        <li>No backend, database, or accounts</li>
      </ul>
      `,
        role: `
      Creator & Developer<br/>
      Designed the product and built the calculator engine, UI, SEO setup, and deployment.
      `,
        techStack: [
            'Next.js',
            'TypeScript',
            'Tailwind CSS',
            'Radix UI',
            'Vitest',
            'Cloudflare Pages',
        ],
        thumbnail: '/projects/kitpulse-1.png',
        longThumbnail: '/projects/kitpulse-1.png',
        images: ['/projects/kitpulse-1.png'],
    },

    {
        title: 'ConfigGuard',
        slug: 'configguard',
        liveUrl: 'https://configuard.vercel.app',
        sourceCode: '',
        year: 2026,
        description: `
      A local-first security analyzer for AI coding assistants (Claude Code and Cursor). It reads assistant settings, MCP servers, skills and instruction files on your machine and reports leaked secrets, wide-open permissions and risky MCP servers, with secrets redacted. Scans are offline; sync to the dashboard is optional and asks first.<br/><br/>

      Key Features:<br/>
      <ul>
        <li>🔍 34 Security Rules: Across secrets, permissions, MCP servers, skills and instructions, and configuration health</li>
        <li>🔑 Secret Redaction: Values are redacted before any output exists, and validated in tests</li>
        <li>🧾 Reports: Terminal, JSON and HTML reports, plus a CI gate with <code>--fail-on</code></li>
        <li>🛠️ Safe Fixes: <code>configguard fix</code> previews changes, asks per change and keeps a verified backup</li>
        <li>🤖 Optional AI Advisor: Anthropic-backed explanations that only see rule IDs, never file contents</li>
        <li>📊 Web Dashboard: Scan history, findings triage, advisor and report downloads</li>
        <li>☁️ Opt-in Sync: Uploads sanitised findings to Supabase with row-level security and token-based CLI login</li>
      </ul><br/>

      Technical Highlights:
      <ul>
        <li>pnpm monorepo: Node.js 22+ CLI in TypeScript (commander, Zod, tsdown) and a SvelteKit 3 web app</li>
        <li>Supabase Postgres with row-level security on every table, and uploads through a security-definer function with rate limits and idempotent ingest</li>
        <li>212 Vitest tests and 21 Playwright scenarios, with axe accessibility checks on every page</li>
        <li>Hardened CSP, HSTS and session cookies, with fixes from an independent security review</li>
        <li>GitHub Actions CI on Ubuntu, macOS and Windows, with gitleaks secret scanning</li>
        <li>Deployed on Vercel</li>
      </ul>
      `,
        role: `
      Creator<br/>
      Designed and built the CLI, rule engine, reports, dashboard and sync backend end to end.
      `,
        techStack: [
            'Node.js 22+',
            'TypeScript',
            'pnpm',
            'SvelteKit 3',
            'Svelte 5',
            'Tailwind CSS 4',
            'Supabase',
            'PostgreSQL',
            'Zod',
            'Vitest',
            'Playwright',
            'GitHub Actions',
            'Vercel',
        ],
        thumbnail: '/projects/configguard-1.webp',
        longThumbnail: '/projects/configguard-2.webp',
        images: ['/projects/configguard-1.webp', '/projects/configguard-2.webp'],
    },

    {
        title: 'Allianz Inspection Hub',
        slug: 'inspection-hub',
        liveUrl: 'https://eng.inspectionhub.allianz.co.uk/',
        year: 2025,
        description: `
      A comprehensive inspection management platform built for Allianz field engineers to streamline on-site inspection workflows, reporting, and data visualization.<br/><br/>

      Key Features:<br/>
      <ul>
        <li>🗺️ Google Maps Integration: Location-based inspection assignment and field navigation</li>
        <li>📋 Inspection Workflows: Structured multi-step inspection forms with validation</li>
        <li>📊 Reporting & Analytics: Dynamic report generation with data visualization components</li>
        <li>♿ Accessibility Compliant: Keyboard navigation, breadcrumbs, ARIA patterns, and responsive layouts</li>
        <li>⚡ Performance Optimized: Infinite scrolling, optimized API consumption, lazy loading</li>
      </ul><br/>

      Technical Highlights:
      <ul>
        <li>Built with Angular 13 and TypeScript using GraphQL (Apollo Client) for efficient data fetching</li>
        <li>Integrated Google Maps API for field engineer location tracking and task assignment</li>
        <li>Automated test coverage with Jasmine/Karma (unit) and Cypress (E2E)</li>
        <li>Maintained CI/CD pipelines in Azure DevOps using YAML</li>
      </ul>
      `,
        role: `
      Software Developer (Frontend Focused)<br/>
      Contributed across the full stack:
      <ul>
        <li>🎨 Frontend: Built and maintained Angular components with TypeScript</li>
        <li>🔗 API Layer: Integrated GraphQL queries/mutations via Apollo Client</li>
        <li>🗺️ Maps: Implemented Google Maps features for field inspection workflows</li>
        <li>✅ Testing: Wrote unit tests (Jasmine/Karma) and E2E tests (Cypress)</li>
        <li>⚙️ DevOps: Maintained Azure DevOps CI/CD pipelines with YAML</li>
        <li>♿ Accessibility: Led keyboard navigation and WCAG compliance improvements</li>
      </ul>
      `,
        techStack: [
            'Angular 13',
            'TypeScript',
            'GraphQL',
            'Apollo Client',
            'Google Maps API',
            'Jasmine',
            'Karma',
            'Cypress',
            'Azure DevOps',
        ],
        thumbnail: '/projects/IH1.png',
        longThumbnail: '/projects/IH2.png',
        images: ['/projects/IH1.png', '/projects/IH2.png'],
    },

    {
        title: 'Kinetic Inspect',
        slug: 'kinetic-inspect-mobile',
        liveUrl: '',
        year: 2025,
        description: `
      A cross-platform mobile inspection application built with Flutter, enabling field engineers to conduct inspections, generate reports, and sync data seamlessly on both iOS and Android.<br/><br/>

      Key Features:<br/>
      <ul>
        <li>📱 Cross-Platform: Single codebase running natively on iOS and Android via Flutter</li>
        <li>📋 Inspection Workflows: Step-by-step guided inspection process with form validation</li>
        <li>📄 Report Generation: Automated PDF report creation from completed inspections</li>
        <li>🔌 API Integration: Connected to .NET backend APIs and SQL Server for data persistence</li>
        <li>🧪 API Validation: Tested and validated all endpoints using Postman</li>
      </ul><br/>

      Technical Highlights:
      <ul>
        <li>Developed using Flutter (Dart) for true cross-platform performance</li>
        <li>Integrated with .NET REST APIs for inspection data management</li>
        <li>Implemented offline-capable inspection workflows with local state management</li>
        <li>Validated backend API contracts and responses using Postman collections</li>
      </ul>
      `,
        role: `
      Mobile Developer<br/>
      Led mobile development end-to-end:
      <ul>
        <li>📱 Flutter Development: Built all screens and inspection workflow UI components</li>
        <li>🔗 API Integration: Connected Flutter app to .NET REST APIs and SQL Server</li>
        <li>📄 Report Generation: Implemented automated inspection report export feature</li>
        <li>🧪 Testing: Validated API endpoints and data flows using Postman</li>
        <li>🚀 Deployment: Managed builds for both iOS and Android platforms</li>
      </ul>
      `,
        techStack: [
            'Flutter',
            'Dart',
            '.NET APIs',
            'SQL Server',
            'REST APIs',
            'Postman',
        ],
        thumbnail: '/projects/KIM.jpeg',
        longThumbnail: '/projects/KIM2.jpeg',
        images: ['/projects/KIM.jpeg', '/projects/KIM2.jpeg'],
    },

    {
        title: 'Smart Real Estate MLSP',
        slug: 'smart-real-estate',
        liveUrl: '',
        year: 2025,
        description: `
      A scalable real estate platform built on the ABP Framework, enabling property listing, visualization, and management with advanced role-based access and mapping features.<br/><br/>

      Key Features:<br/>
      <ul>
        <li>🏠 Property Listings: Organized property catalog with filtering and search capabilities</li>
        <li>🗺️ Maps Integration: Google Maps and Google Directions APIs for property visualization and navigation</li>
        <li>🔐 Role-Based Access: Dynamic UI rendering based on user roles and permissions</li>
        <li>⚡ Performance Optimized: Lazy loading, optimized API consumption, and component-based architecture</li>
        <li>✅ Tested: Unit tests with Jasmine/Karma ensuring component reliability</li>
      </ul><br/>

      Technical Highlights:
      <ul>
        <li>Built with Angular 16 and TypeScript on the ABP (ASP.NET Boilerplate) architecture</li>
        <li>Integrated Google Maps and Directions APIs for property location features</li>
        <li>Applied lazy loading for improved initial load performance</li>
        <li>Implemented role-based access control with dynamic UI rendering per user role</li>
      </ul>
      `,
        role: `
      Software Engineer<br/>
      Full frontend ownership:
      <ul>
        <li>🎨 Frontend: Built scalable Angular 16 modules with TypeScript</li>
        <li>🗺️ Maps: Integrated Google Maps and Directions APIs for property features</li>
        <li>🔐 Auth & Roles: Implemented role-based access controls and dynamic UI rendering</li>
        <li>⚡ Performance: Applied lazy loading and component-based architecture patterns</li>
        <li>✅ Testing: Wrote unit tests with Jasmine/Karma for component stability</li>
      </ul>
      `,
        techStack: [
            'Angular 16',
            'TypeScript',
            'REST APIs',
            'ABP Framework',
            'Google Maps API',
            'Google Directions API',
            'Jasmine',
            'Karma',
        ],
        thumbnail: '/projects/mls1.png',
        longThumbnail: '/projects/mls2.png',
        images: ['/projects/mls1.png', '/projects/mls2.png'],
    },

    {
        title: 'Slaxy by Alex',
        slug: 'slaxy',
        liveUrl: 'https://slaxy.de/',
        year: 2020,
        description: `
      A custom Shopify e-commerce store built for the German market, featuring a responsive storefront, third-party plugin integrations, and a polished user experience across all devices.<br/><br/>

      Key Features:<br/>
      <ul>
        <li>🛒 Custom Storefront: Tailored Shopify theme with brand-specific UI design</li>
        <li>📱 Fully Responsive: Optimized layout across desktop, tablet, and mobile</li>
        <li>🔌 Third-Party Plugins: Integrated marketing tools, payment gateways, and app extensions</li>
        <li>🧪 Manual Testing: Cross-device and cross-browser UI validation</li>
        <li>🚀 SEO Optimized: Improved page structure and performance for search discoverability</li>
      </ul><br/>

      Technical Highlights:
      <ul>
        <li>Built on Shopify with custom Liquid templating and CSS/JS customizations</li>
        <li>Integrated third-party payment gateways and marketing plugins</li>
        <li>Performed thorough manual testing across browsers and device sizes</li>
        <li>Optimized page performance and SEO structure for the German market</li>
      </ul>
      `,
        role: `
      Shopify Developer<br/>
      End-to-end Shopify development:
      <ul>
        <li>🎨 Theme Development: Customized Shopify Liquid templates and CSS/JS</li>
        <li>🔌 Integrations: Added third-party apps, payment gateways, and marketing tools</li>
        <li>🧪 QA: Conducted cross-browser and responsive UI testing</li>
        <li>🚀 Performance: Resolved production issues and optimized page load speed</li>
        <li>📈 SEO: Improved page structure and metadata for search engines</li>
      </ul>
      `,
        techStack: [
            'Shopify',
            'Liquid',
            'JavaScript',
            'CSS3',
            'Third-Party APIs',
            'Payment Gateways',
        ],
        thumbnail: '',
        longThumbnail: '',
        images: [],
    },

    {
        title: 'Eliquids Store',
        slug: 'eliquids',
        liveUrl: '',
        year: 2020,
        description: `
      A Shopify-based e-commerce store for an eliquids/vape brand, featuring a fully customized storefront with product catalog management, responsive design, and seamless third-party integrations.<br/><br/>

      Key Features:<br/>
      <ul>
        <li>🛒 Product Catalog: Organized eliquid product listings with variant management</li>
        <li>📱 Responsive Design: Consistent shopping experience across all screen sizes</li>
        <li>🔌 App Integrations: Integrated third-party Shopify apps and marketing tools</li>
        <li>💳 Payment Setup: Configured payment gateway for smooth checkout flow</li>
        <li>🧪 Cross-Browser Testing: Validated UI behavior across multiple browsers and devices</li>
      </ul><br/>

      Technical Highlights:
      <ul>
        <li>Customized Shopify theme using Liquid templating with brand-specific styling</li>
        <li>Integrated third-party Shopify apps for enhanced store functionality</li>
        <li>Performed manual testing and UI validation for consistent UX</li>
        <li>Optimized product page performance and SEO structure</li>
      </ul>
      `,
        role: `
      Shopify Developer<br/>
      Full store development and QA:
      <ul>
        <li>🎨 Theme Customization: Built and styled Shopify Liquid templates</li>
        <li>🔌 Integrations: Connected third-party apps and payment solutions</li>
        <li>🧪 Testing: Cross-browser and responsive testing for UI consistency</li>
        <li>⚡ Optimization: Improved page speed and SEO for product discoverability</li>
      </ul>
      `,
        techStack: [
            'Shopify',
            'Liquid',
            'JavaScript',
            'CSS3',
            'Third-Party Apps',
            'Payment Gateways',
        ],
        thumbnail: '/projects/eliquids1.png',
        longThumbnail: '/projects/eliquids2.png',
        images: ['/projects/eliquids1.png', '/projects/eliquids2.png'],
    },

    {
        title: 'YaleTown Floor',
        slug: 'yaletown-floor',
        liveUrl: '',
        year: 2021,
        description: `
      A Shopify-based e-commerce platform for a flooring brand, enhanced with additional custom features, third-party integrations, and comprehensive cross-browser testing for a consistent shopping experience.<br/><br/>

      Key Features:<br/>
      <ul>
        <li>🪵 Product Showcase: Visual flooring product catalog with detailed variant options</li>
        <li>📱 Responsive Layout: Fully tested across desktop, tablet, and mobile devices</li>
        <li>🔌 Third-Party Integrations: Extended store functionality with Shopify apps and plugins</li>
        <li>🌐 Cross-Browser Support: Validated consistent behavior across all major browsers</li>
        <li>⚡ Performance: Optimized page load times and UI component rendering</li>
      </ul><br/>

      Technical Highlights:
      <ul>
        <li>Customized existing Shopify theme with additional features and styling</li>
        <li>Integrated third-party Shopify apps for enhanced store capabilities</li>
        <li>Conducted thorough cross-browser and responsive testing</li>
        <li>Resolved UI inconsistencies and improved overall performance</li>
      </ul>
      `,
        role: `
      Shopify Developer<br/>
      Feature development and QA:
      <ul>
        <li>🎨 Customization: Extended existing theme with new features via Liquid/JS/CSS</li>
        <li>🔌 Integrations: Configured third-party plugins and Shopify app integrations</li>
        <li>🧪 Testing: Comprehensive cross-browser and responsive testing</li>
        <li>🐛 Bug Fixes: Resolved production issues and UI inconsistencies</li>
        <li>⚡ Performance: Improved page load speed and rendering efficiency</li>
      </ul>
      `,
        techStack: [
            'Shopify',
            'Liquid',
            'JavaScript',
            'CSS3',
            'Third-Party Apps',
        ],
        thumbnail: '/projects/yaletown1.png',
        longThumbnail: '/projects/yaletown2.png',
        images: ['/projects/yaletown1.png', '/projects/yaletown2.png'],
    },
];

export const MY_EXPERIENCE = [
    {
        title: 'Software Engineer',
        company: 'Contour Software',
        duration: 'Jan 2022 - Present',
    },
    {
        title: 'Frontend Developer (Part-time)',
        company: 'SmartMLSP',
        duration: 'Nov 2022 - Oct 2025',
    },
    {
        title: 'Full Stack Developer',
        company: 'Gaper.io',
        duration: 'Aug 2021 - Dec 2021',
    },
    {
        title: 'Associate Software Engineer',
        company: 'Volpea Solutions',
        duration: 'July 2020 - July 2021',
    },
];
