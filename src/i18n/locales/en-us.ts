const enUs = {
    translations: {
        translateOptions: {
            label: "Language",
            portuguese: "Portuguese",
            english: "English",
            spanish: "Spanish",
        },
        nav: {
            home: "Home",
            journey: "Journey",
            work: "Work",
            contact: "Contact",
        },
        seo: {
            home: {
                title: "Eduardo Martins — Software Engineer",
                description:
                    "Software Engineer & Frontend Specialist. JavaScript, TypeScript, React, Node.js, microfrontends and design systems.",
            },
            journey: {
                title: "Journey — Eduardo Martins",
                description:
                    "My experience, education and the technologies I work with as a software engineer.",
            },
            work: {
                title: "Work — Eduardo Martins",
                description:
                    "Products I built end to end, open-source libraries and tools, and client projects.",
            },
            contact: {
                title: "Contact — Eduardo Martins",
                description:
                    "Let's talk about your project. I'm open to new opportunities.",
            },
        },
        pages: {
            journey: {
                eyebrow: "Journey",
                title: "Experience & education",
                intro: "Where I've worked, the technologies I know well, and how I got here.",
            },
            work: {
                eyebrow: "Work",
                title: "Products & projects",
                intro: "Products I built end to end, open-source libraries and tools, and tailored projects for clients.",
                jumpTo: "Jump to section",
                githubChip: "On GitHub",
                sections: {
                    product: {
                        eyebrow: "Products",
                        title: "Products I built end to end",
                        intro: "Complete SaaS products and systems — from the database to the interface — conceived, designed and shipped by me.",
                    },
                    openSource: {
                        eyebrow: "Open source",
                        title: "Libraries & tools",
                        intro: "Open code for others to use: a library published on npm and an extension for the Linux desktop.",
                    },
                    client: {
                        eyebrow: "Clients",
                        title: "Client projects",
                        intro: "Tailored work, built around the brand and needs of the people who hired me.",
                    },
                },
            },
        },
        works: {
            type: "Own product",
            typeClient: "Client project",
            typeOpenSource: "Open source",
            viewCase: "View case study",
            labels: {
                back: "Work",
                aboutTitle: "About the project",
                roleLabel: "My role",
                stackLabel: "Stack",
                modulesTitle: "System modules",
                builtTitle: "What I built",
                visitSite: "View live",
                viewNpm: "View on npm",
                featuresTitle: "Key features",
                repoSource: "Source on GitHub",
                repoBackend: "API source",
                repoFrontend: "Frontend source",
            },
            infinider: {
                tagline:
                    "A complete restaurant management platform — from the digital menu to a real-time operations dashboard.",
                aboutTitle: "About the project",
                summary:
                    "Infinider is a full-stack product I built to digitize restaurant operations: a customer ordering portal, a management dashboard for operators and owners, and a multi-tenant backend with real-time updates.",
                role: "Full-stack — architecture, frontend, backend and design system",
                roleLabel: "My role",
                stackLabel: "Stack",
                back: "Work",
                components: {
                    title: "System architecture",
                    liveLabel: "View live",
                    npmLabel: "View on npm",
                    backend: {
                        name: "Backend",
                        desc: "NestJS API with WebSocket for real-time events, RBAC and multi-tenancy — each restaurant with isolated data. Persistence with TypeORM and MySQL.",
                    },
                    manager: {
                        name: "Management dashboard",
                        desc: "React frontend for operators and owners: live orders, table map, product catalog, reports and audit log.",
                    },
                    landing: {
                        name: "Landing page",
                        desc: "Marketing site that presents the product and converts interested restaurants.",
                    },
                    webOrder: {
                        name: "Online menu",
                        desc: "Customer-facing ordering portal: digital menu, tab and checkout right from the table or counter.",
                    },
                    designSystem: {
                        name: "Design System",
                        desc: "Component library published to npm as @fast-food/design-system: React + TypeScript + Vite, built on Atomic Design, with Tailwind, color/spacing/typography tokens and Storybook docs — consumed by every frontend.",
                    },
                },
            },
            chavetta: {
                tagline:
                    "A real-estate management SaaS that takes a property from listing to rent payout in a single system — storefront, CRM, contracts and cash.",
                summary:
                    "Chavetta is a full-stack product for agents and real-estate agencies: the same property record feeds the public storefront, the lead funnel, the visit schedule, the lease contract and the cash register. No copying data between tools — from the first listing to the rent payout, everything in one place.",
                role: "Full-stack — product, architecture, frontend and API",
                components: {
                    listings: {
                        name: "Listings & storefront",
                        desc: "Property records with photos, search across 13 filters and a branded public storefront that publishes to the ZAP, VivaReal and OLX portals and captures leads straight into the CRM.",
                        tags: ["Storefront", "13 filters", "Photo upload"],
                    },
                    crm: {
                        name: "CRM & funnel",
                        desc: "A sales funnel as a 7-stage kanban: every storefront visitor becomes a lead automatically and advances by dragging the card.",
                        tags: ["Kanban", "7 stages", "Auto leads"],
                    },
                    agenda: {
                        name: "Clients & schedule",
                        desc: "Matching between client preferences and available properties, owners with banking and PIX details, and a visit schedule with automatic WhatsApp confirmation.",
                        tags: ["Property match", "Schedule", "WhatsApp"],
                    },
                    finance: {
                        name: "Finance & cash",
                        desc: "Cash flow with income and expenses; rent, payout, commission and late fees post to the register automatically, with a dashboard of inventory, funnel and monthly balance.",
                        tags: ["Cash flow", "Commissions", "Dashboard"],
                    },
                    rent: {
                        name: "Rentals & billing",
                        desc: "Lease contracts with automatic installments, boleto and PIX with automatic reconciliation, overdue control with proportional fees and interest, and batch payouts to owners.",
                        tags: ["Boleto & PIX", "Auto reconciliation", "Payout"],
                    },
                    marketing: {
                        name: "AI marketing",
                        desc: "A VRSync feed for the portals and copy for Instagram, Facebook and TikTok generated with AI in each network's tone.",
                        tags: ["VRSync", "ZAP · VivaReal · OLX", "Generative AI"],
                    },
                },
            },
            teamManager: {
                tagline:
                    "A team-management kit for small and mid-sized companies: what gets decided in the meeting turns into results, without scattered spreadsheets.",
                summary:
                    "The Team Management Kit brings the full management cycle into a single system — from diagnosing the area to the indicators. Five modules and fifteen tools to organize responsibilities, run meetings with an agenda, follow up on commitments, develop people and track goals, with five access profiles and PDF reports.",
                role: "Full-stack — product, architecture, frontend and backend",
                components: {
                    organization: {
                        name: "Organization & processes",
                        desc: "Area diagnosis, an activity matrix, a responsibility map with decision levels (executes, recommends, decides, approves) and operating procedures.",
                        tags: ["Activity matrix", "Responsibilities", "SOPs"],
                    },
                    routine: {
                        name: "Routine & meetings",
                        desc: "Meetings with an agenda, decisions and next steps; agreements and commitments tied to the source meeting, each with an owner and a deadline.",
                        tags: ["Agenda", "Decisions", "Commitments"],
                    },
                    people: {
                        name: "People & development",
                        desc: "Check-ins, feedback, IDPs and conflict mediation — confidential records with their own access rules: one manager can't see what another recorded.",
                        tags: ["Feedback", "IDP", "Per-role privacy"],
                    },
                    performance: {
                        name: "Performance & improvement",
                        desc: "Incident logging, action plans with an owner and deadline, and an indicators dashboard with target, unit and an evolution chart.",
                        tags: ["Action plans", "Indicators", "Goals"],
                    },
                    tracking: {
                        name: "Continuous tracking",
                        desc: "A follow-up calendar and an integrated agenda that bring together, by date, events, meetings, commitments, actions and activities for the period.",
                        tags: ["Integrated agenda", "Calendar", "PDF reports"],
                    },
                },
            },
            kesia: {
                tagline:
                    "A portfolio site for a graphic designer — showcasing visual identity, logos and social content, from concept to final piece.",
                summary:
                    "I built the portfolio for Kesia Silva, a graphic designer from Florianópolis: a single-page site that organizes six visual-identity projects, her background and her services into a smooth flow. A tailored interface for her brand, with editorial typography and a responsive layout from desktop to mobile.",
                role: "Frontend — interface, development and deploy",
                components: {
                    hero: {
                        name: "Opening & navigation",
                        desc: "A hero with editorial typography, a navigable section index and smooth scrolling between sections, with a direct CTA to contact.",
                        tags: ["Editorial type", "Index", "Smooth scroll"],
                    },
                    projects: {
                        name: "Project gallery",
                        desc: "Six visual-identity and social-content projects, each with a description and a grid of pieces — logo, packaging, card and social.",
                        tags: ["6 projects", "Piece grid"],
                    },
                    journey: {
                        name: "Background & services",
                        desc: "The designer's experience, education and eight services, organized into scannable sections.",
                        tags: ["Experience", "8 services"],
                    },
                    contact: {
                        name: "Contact & responsive",
                        desc: "A contact section with email and LinkedIn and a fully responsive layout, from desktop to mobile.",
                        tags: ["Responsive", "Contact"],
                    },
                },
            },
            miniLink: {
                tagline:
                    "A URL-shortening SaaS: short links with custom aliases, QR codes and analytics for every click — without storing the clicker's IP.",
                summary:
                    "mini-link is a URL shortener I built end to end: a NestJS API that creates the links, serves the redirect at the domain root and records every click, plus a React dashboard to create, manage and analyze links. It goes beyond the short link, with customizable QR codes, stats by day, country, device and referrer, plans with monthly quotas, a public API with access keys and an admin panel with abuse-report moderation — all designed with privacy (LGPD) in mind.",
                role: "Full-stack — product, architecture, API, frontend and deploy",
                repos: {
                    backend: "API source",
                    frontend: "Dashboard source",
                },
                components: {
                    shortener: {
                        name: "Shortening & QR codes",
                        desc: "Generated codes or custom aliases with availability checked as you type, expiration dates and editable destinations. Every link gets a QR code with live preview, adjustable colors and size, and PNG or SVG download.",
                        tags: ["Custom aliases", "Expiration", "PNG/SVG QR codes"],
                    },
                    redirect: {
                        name: "Tracked redirects",
                        desc: "Short links answer at the domain root with a non-cached 302, so every visit is counted and destination changes apply instantly. Link previews (HEAD) don't count as clicks, bots are detected, and missing, expired or blocked links land on dedicated pages.",
                        tags: ["Non-cached 302", "Bot detection", "Rate limiting"],
                    },
                    analytics: {
                        name: "Privacy-first analytics",
                        desc: "Clicks-per-day chart in the viewer's time zone, period totals and rankings by country, device, browser, OS and referrer. Unique visitors are counted with a daily-salted IP hash — the IP is never stored, and only the referrer's domain is kept.",
                        tags: ["Clicks per day", "GeoIP", "LGPD"],
                    },
                    saas: {
                        name: "Plans & public API",
                        desc: "Free, Pro and Business plans with monthly link quotas, plan-gated features and 30 to 365 days of analytics history. API keys whose secret is shown only once, and a v1 API for links and stats with per-key rate limits.",
                        tags: ["3 plans", "API keys", "API v1"],
                    },
                    admin: {
                        name: "Admin & moderation",
                        desc: "Dashboard with platform metrics, user and plan management, link blocking and an abuse-report queue — anyone can report an abusive link through a public page.",
                        tags: ["Metrics", "Abuse reports", "Link blocking"],
                    },
                },
            },
            reactStepFlow: {
                tagline:
                    "A headless, type-safe React library for guided tours and onboarding — published on npm, with a React-free core and built-in accessibility.",
                summary:
                    "react-step-flow is an open-source library I published on npm for building guided tours, walkthroughs and onboarding in React apps — in the spirit of React Joyride and Shepherd.js, but headless: all the logic lives in a pure, React-free core and the UI is fully replaceable. The public API is fully typed, the test suite runs on Vitest, every scenario is documented in Storybook and each version ships automatically with semantic-release.",
                role: "Author and maintainer — API, architecture, testing and publishing",
                components: {
                    headless: {
                        name: "Headless, typed core",
                        desc: "The engine — store, navigation, element registry and typed events — doesn't depend on React or touch the DOM. React subscribes through useSyncExternalStore with narrow selectors, so starting a tour never re-renders the whole app.",
                        tags: ["Headless", "useSyncExternalStore", "TypeScript"],
                    },
                    slots: {
                        name: "Slots & theming",
                        desc: "Tooltip, overlay and spotlight are slots: swap any of them for your own component without touching the logic. The default tooltip reads CSS custom properties, so a dark theme needs no code, and positioning uses Floating UI.",
                        tags: ["Slots", "CSS variables", "Floating UI"],
                    },
                    flows: {
                        name: "Dynamic & multi-page flows",
                        desc: "Steps can be added, removed or edited while a tour is running. A single flow can span several routes through typed metadata, with no router coupling, and events and callbacks report every step change.",
                        tags: ["Dynamic flows", "Multi-route", "Events"],
                    },
                    persistence: {
                        name: "Persistence",
                        desc: "A completed tour doesn't show up again; bump the flow's version to show it after a change. Storage is a pluggable adapter — localStorage by default, or your own server.",
                        tags: ["localStorage", "Per-flow version", "Adapter"],
                    },
                    a11y: {
                        name: "Accessibility",
                        desc: "Focus is trapped in the tooltip, Escape closes it and focus returns when the tour ends. The tooltip is a dialog with per-instance ids — safe with micro-frontends — and an aria-live region announces “Step X of N”, with localizable text.",
                        tags: ["Focus trap", "ARIA", "Screen readers"],
                    },
                },
            },
            clipHistory: {
                tagline:
                    "A GNOME Shell extension that brings Windows' Win+V clipboard history to Ubuntu on Wayland: press Super+V, pick, paste.",
                summary:
                    "Ubuntu on Wayland has no equivalent to Windows' Win+V. ubuntu-clip-history fills that gap as a GNOME Shell extension: Super+V opens a popup at the text cursor with everything you've copied — text and images — and the chosen item is pasted back automatically. The history comes from the GPaste daemon over D-Bus, without stealing keyboard focus, and pasting happens inside the Shell itself, with no external tools.",
                role: "Author — architecture, development, testing and CI",
                components: {
                    integration: {
                        name: "History without stealing focus",
                        desc: "On Wayland, reading the clipboard from outside the compositor means grabbing keyboard focus — the app in use flickers and open menus close. The extension only listens to GPaste's D-Bus signal and reads its items, never touching focus.",
                        tags: ["Wayland", "D-Bus", "GPaste"],
                    },
                    paste: {
                        name: "Automatic paste",
                        desc: "When you pick an item, it's copied again and Ctrl+V is injected through a Clutter virtual keyboard into the window that had focus. In terminals, the extension recognizes the window and sends Ctrl+Shift+V instead.",
                        tags: ["Clutter", "Virtual keyboard", "Terminals"],
                    },
                    picker: {
                        name: "Popup at the cursor",
                        desc: "The popup opens at the text cursor, with type-to-search, keyboard navigation, image thumbnails, pinned items that never expire, and single or bulk deletion with confirmation. It follows the system's light or dark theme.",
                        tags: ["Search", "Pinned items", "Light/dark theme"],
                    },
                    privacy: {
                        name: "Protected passwords",
                        desc: "Items GPaste flags as passwords are masked: the value is never shown and never matches a search — it's only copied again when chosen.",
                        tags: ["Masking", "Privacy"],
                    },
                    quality: {
                        name: "Tests, translations & CI",
                        desc: "Pure logic lives in modules tested with gjs, including the D-Bus layer, which is injectable. The UI is translated with gettext and CI fails if any string is left untranslated. The shortcut can be changed in the preferences.",
                        tags: ["gjs tests", "gettext", "GitHub Actions"],
                    },
                },
            },
            dailyHealthyGoals: {
                tagline:
                    "A health app that builds the day's goals — meals and workouts — from how you're feeling.",
                summary:
                    "Daily Healthy Goals starts with a simple check-in — how are you feeling today? — and generates the day's goals: meals organized by time of day and suited to the user's age, and exercises with sets, reps and rest. What each person can access depends on their subscription plan, paid through Stripe, and anyone who just wants to try it can use guest mode without signing up. I built the NestJS API and the React app, with an admin panel and a UI in three languages.",
                role: "Full-stack — product, API, frontend and payments",
                components: {
                    checkin: {
                        name: "Daily check-in",
                        desc: "The user picks how they feel that day — in pain, bloated, normal… — and the API generates the matching plan. There's one check-in per day; redoing it cascades and removes the previous goals.",
                        tags: ["Daily state", "Generated plan", "Once a day"],
                    },
                    goals: {
                        name: "Meal & workout goals",
                        desc: "Meals by time of day, filtered by age range, with recipes and ingredients, plus exercises prescribed with sets, reps and rest. Each goal is checked off as the day goes on.",
                        tags: ["Meals", "Prescriptions", "Progress"],
                    },
                    plans: {
                        name: "Plans & payments",
                        desc: "User types and bronze, silver and gold plans decide which foods and exercises are available. Payment goes through Stripe Checkout, and a webhook unlocks the plan as soon as it's confirmed.",
                        tags: ["Stripe Checkout", "Webhook", "Bronze · Silver · Gold"],
                    },
                    guest: {
                        name: "Guest mode & library",
                        desc: "Guests get a temporary plan with nothing stored in the database — their goals are kept in the browser. The library gathers foods and exercises with filters.",
                        tags: ["No sign-up", "Library", "Filters"],
                    },
                    admin: {
                        name: "Admin & languages",
                        desc: "Dashboard with metrics and CRUD for users (with soft delete), foods, exercises and plans. The UI is available in Portuguese, English and Spanish, with components organized in Atomic Design.",
                        tags: ["Metrics", "CRUD", "pt · en · es"],
                    },
                },
            },
            packFlow: {
                tagline:
                    "An ERP/CRM for packaging distributors: field orders, visit routes, stock, store credit and purchasing in one system.",
                summary:
                    "PackFlow runs the operation of plastic-packaging distributors and resellers. Sales reps enter orders on their phones while following the day's visit route; deliveries deduct stock; store credit is tracked per customer; and restocking purchases start from suggestions computed from stock levels. The NestJS API has two access profiles — admin and operator — and the React frontend is mobile-first.",
                role: "Full-stack — product, API and frontend",
                components: {
                    sales: {
                        name: "Orders & daily route",
                        desc: "Customers with a fixed visit day make up the day's route. Orders are entered on a phone, move through statuses until delivery, and delivery deducts stock.",
                        tags: ["Mobile-first", "Visit routes", "Order status"],
                    },
                    stock: {
                        name: "Stock & ledger",
                        desc: "Products with unit of measure, cost, sale price and minimum and maximum stock. Every inbound and outbound movement is recorded in a stock ledger, with physical-count adjustments, always inside a transaction.",
                        tags: ["Stock ledger", "Min/max", "Transactional"],
                    },
                    credit: {
                        name: "Store credit",
                        desc: "Credit sales per customer, with a credit limit and quick settlement; the outstanding total shows up on the dashboard.",
                        tags: ["Credit limit", "Settlement"],
                    },
                    purchasing: {
                        name: "Purchasing & suppliers",
                        desc: "Suppliers linked to the products they sell. A purchase order starts from a suggestion — anything below minimum, topped up to maximum — and goes through receiving checks and financial approval.",
                        tags: ["Purchase suggestions", "Receiving checks", "Accounts payable"],
                    },
                    access: {
                        name: "Dashboard & access profiles",
                        desc: "The home page sums up the day: route, low stock, store credit and bills to pay. Admins have full access while operators are limited to daily operations, via RBAC with global guards and refresh-token sessions.",
                        tags: ["RBAC", "JWT + refresh", "Daily summary"],
                    },
                },
            },
        },
        header: {
            about: "About",
            experiences: "Experience",
            skills: "Skills",
            repositories: "Projects",
            contact: "Contact",
        },
        home: {
            introduction: {
                hi: "Hi, I'm",
                available: "Available for new opportunities",
                developer: "Software Engineer · Frontend Specialist",
                description:
                    "JavaScript and TypeScript specialist building scalable web apps, microfrontends and design systems — from backend to frontend, with a focus on performance and user experience.",
                resume: "Download resume",
                viewWork: "View projects",
            },
            about: {
                title: "A bit about me",
                quickFacts: "Quick facts",
                description1:
                    "I'm a developer passionate about technology, with 5+ years of experience building modern, scalable and high-performance solutions. My specialty is the JavaScript and TypeScript ecosystem, from backend to frontend, always focused on quality, maintainability and user experience.",
                description2:
                    "I currently work as a Front-end Developer at Viasoft, working with microfrontend and monolithic architectures using Single-SPA, Webpack (Module Federation) and Vite. I take part in system design, code standards, versioning and releases, as well as building complete design systems with React, Storybook and testing.",
                description3:
                    "On the backend, I have experience with BFFs and microservices in Node.js, Express and NestJS. My work covers the whole delivery chain — from database modeling to CI/CD pipelines, testing and deployment on Linux environments with Docker and Nginx.",
                stats: {
                    years: "Years of experience",
                    projects: "Projects shipped",
                    companies: "Companies",
                },
                facts: [
                    "Florianópolis, Santa Catarina, Brazil",
                    "Currently at Viasoft (fully remote)",
                    "JavaScript & TypeScript specialist",
                    "Focused on microfrontends and design systems",
                    "Languages: Portuguese, English and Spanish",
                ],
            },
            experience: {
                title: "Where I've worked",
                present: "Present",
                present_short: "Now",
                locationType: {
                    remote: "Remote",
                    hybrid: "Hybrid",
                    onsite: "On-site",
                },
                duration: {
                    year: "yr",
                    years: "yrs",
                    month: "mo",
                    months: "mos",
                },
                items: {
                    viasoft:
                        "Development and maintenance of modular micro frontend solutions with Single-SPA, Webpack (Module Federation) and Vite. I work on system design, import maps configuration, versioning and releases, contribute to the design system (Atomic Design, Storybook) and to CI/CD pipelines with unit, integration and E2E tests.",
                    audacesMid:
                        "Monolithic frontend architecture, microservices backend and BFF, with integrations to internal and external systems (SAP, Superlógica, Bitrix). Managed AWS services (S3, EC2, Lambda), Linux environments with Docker, PM2 and Nginx, relational database modeling and CI/CD pipelines.",
                    audacesJunior:
                        "Full stack development of internal systems with Node.js and React, building integrations between platforms, relational database modeling and Linux environment setup with Docker and PM2. Active participation in code reviews, testing and bug fixing.",
                    feeltech:
                        "End-to-end agile recruitment platform: frontend and backend architecture definition, reusable React components and a design system with Styled Components, REST APIs in Node.js/TypeScript, AWS integration and CI/CD pipelines with automated testing.",
                },
            },
            skils: {
                title: "Skills",
                heading: "Technologies I work with",
                groups: {
                    frontend: "Frontend",
                    backend: "Backend",
                    devops: "DevOps & Cloud",
                    databases: "Databases",
                    testing: "Testing & Quality",
                },
            },
            education: {
                title: "Education",
                heading: "Education",
                items: {
                    estacio: "Systems Analysis and Development",
                    ifsc: "Technical Degree in Systems Development",
                },
            },
            repositorie: {
                title: "Projects",
                heading: "Some of my projects",
                stars: "stars",
                watching: "watching",
                forks: "forks",
                showMore: "Show more",
                showLess: "Show less",
                viewGithub: "View on GitHub",
                noDescription: "No description.",
                error: "Couldn't load the repositories right now.",
                retry: "Try again",
            },
            contact: {
                eyebrow: "Let's talk",
                title: "Let's build something together?",
                description:
                    "I'm open to new projects and opportunities. If you'd like to chat or work with me, just reach out.",
                letsGo: "Message on WhatsApp",
                whatsappMessage:
                    "Hi Eduardo, can we talk about a project?",
            },
        },
        footer: {
            copyright: "© 2026 Eduardo Martins. All rights reserved.",
            built: "Built with React and a lot of coffee.",
        },
    },
};

export default enUs;
