import aiChatApiSlide from '../images/ai_chat_api_slide.webp'
import casasIluminadasScreenshot from '../images/casas_iluminadas.webp'
import duartekScreenshot from '../images/duartek.webp'
import finplanProjection from '../images/finplan_projection.webp'
import haScreenshot from '../images/ha_dashboard_2026_12.webp'
import offWorkCalendar from '../images/off_work_calendar.webp'
import { getExperience } from '../utils/experience'
import type { Project } from './types'

function getProjects(): Project[] {
  const experience = getExperience()

  return [
    {
      slug: 'duartek',
      title: 'DUARTEK Website',
      description:
        'Public-facing website for DUARTEK, my local-first smart-home service built on Home Assistant. A fast, content-driven React site that presents the single-app value, the brands it can integrate, and how the service works, backed by a full CI/CD pipeline.',
      problem:
        'DUARTEK needed a site that could explain a genuinely different idea, a local-first smart home that unifies the devices people already own into one app, to non-technical homeowners, and do it in seconds without the generic-template feel. The site is the front door to the service, so it had to build trust and make the value obvious fast.',
      approach:
        'I built it as a content-driven React 19, TypeScript, and Vite single-page app on Vercel. The copy, pricing, FAQ, and brand list live in structured content files; the brand wall serves resized WebP logos, lazy-loaded and deliberately kept out of the JS bundle; and Open Graph metadata plus a generated share image handle link previews. Everything is gated by CI (lint, tests, dependency audit, bundle size, and Lighthouse budgets), and a set of Python scripts generates the brand, favicon, social image, and print-ready flyers so every surface stays consistent.',
      technologies: [
        'React 19',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'React Router',
        'Vitest',
        'Biome',
        'Vercel',
      ],
      links: {
        demo: 'https://www.duartek.pt',
      },
      homeHero: {
        eyebrow: 'Smart-home service website',
        summary:
          'The marketing site for a local-first smart-home service: a fast, content-driven React SPA with a performance-tuned brand wall, Open Graph, and full CI/CD.',
        media: {
          src: duartekScreenshot,
          alt: 'DUARTEK marketing website homepage',
          fit: 'cover',
          objectPosition: 'center top',
        },
      },
      featured: true,
      startDate: '2026-07',
    },
    {
      slug: 'personal-website',
      title: 'Personal Website',
      description:
        'The portfolio you are browsing right now: a content-driven personal website built through AI-assisted development, with an AI chat assistant, fast navigation, and interactive ways to explore my background.',
      problem: `I wanted a portfolio that did more than list technologies. It needed to explain my experience clearly to recruiters, feel like a real product, and give me a practical way to learn modern frontend development. As a backend engineer with ${experience.text} of C#/.NET experience, I also wanted to test how far AI-assisted development could accelerate the learning curve without lowering quality.`,
      approach:
        'I built the site as an ongoing product rather than a one-off landing page. Recurring career information is centralized so the content stays consistent as it evolves, while each page keeps its own voice. On top of the core portfolio experience, I added an AI assistant, command palette, terminal experience, and direct contact flows protected with Cloudflare Turnstile to make the site both useful and memorable. AI helped me iterate quickly, but I kept ownership of the design choices, architecture, copy, and quality bar.',
      technologies: [
        'React 19',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'React Router',
        'Vitest',
        'Biome',
      ],
      links: {
        github: 'https://github.com/pedroduartek/personal-website.ai',
      },
      homeHero: {
        eyebrow: 'AI-assisted product build',
        summary:
          'A content-driven portfolio that combines clear career storytelling with a chat assistant, command palette, and terminal-like exploration paths.',
        media: {
          src: '/pld_logo_header.webp',
          alt: 'Pedroduartek logo used as the visual mark for the personal website project',
          fit: 'contain',
          themeTreatment: 'header-logo',
        },
      },
      history: [
        {
          date: '2026-02',
          title: 'A portfolio with a command palette',
          description:
            'The first version had the main pages, the CV and a command palette. The chat assistant followed in the same month.',
        },
        {
          date: '2026-07',
          title: 'A CV that follows the site',
          description:
            'The CV became a file generated from the same content as the pages, so the two no longer drift apart.',
        },
        {
          date: '2026-12',
          title: 'A chat that remembers',
          description:
            'The assistant streams its answers and remembers the conversation, in the chat window and in the terminal, even after a reload.',
        },
      ],
      featured: true,
      startDate: '2026-02',
    },
    {
      slug: 'ourivesaria-rinchoa',
      title: 'Ourivesaria Rinchoa Website',
      description:
        "Public-facing website for my parents-in-law's jewelry and watch store, built to present in-store services, wedding rings, and contact details with clear Portuguese copy and strong local-business SEO.",
      problem:
        'The store needed a website that matched how the business actually works: a physical shop, personalized service, appointments for wedding rings and watch evaluations, and clear local contact details. Generic small-business templates tend to flatten that into stock sections and vague copy, so I wanted something more specific, easier to trust, and easier for local customers to use.',
      approach:
        'I built a focused React SPA around the main customer journeys: homepage, watch repair and maintenance, weddings, and contacts. Business details, route-level SEO metadata, and reusable copy live in centralized content files so the site stays consistent as details evolve. On top of that, I added lazy-loaded routes, an error boundary, responsive layouts, WebP image delivery, LocalBusiness structured data, and tests covering navigation, accessibility, and SEO behavior so the final site feels tailored rather than templated.',
      technologies: [
        'React 19',
        'TypeScript',
        'Vite',
        'Tailwind CSS 4',
        'React Router 7',
        'Vitest',
        'Vercel',
      ],
      links: {
        github: 'https://github.com/pedroduartek/ourivesaria-rinchoa',
        demo: 'https://ourivesariarinchoa.pt',
      },
      homeHero: {
        eyebrow: 'Local business website',
        summary:
          'A focused storefront site for a real jewelry and watch business, built around trust, wedding-ring appointments, service visibility, and local SEO.',
        media: {
          src: 'https://ourivesariarinchoa.pt/images/social-share.webp',
          alt: 'Social share image for the Ourivesaria Rinchoa website project',
          fit: 'cover',
          objectPosition: 'center top',
        },
      },
      history: [
        {
          date: '2026-03',
          title: 'From Firebase to Vercel',
          description:
            'The site started on Firebase Hosting and moved to Vercel, with automatic checks for page size and Lighthouse scores.',
        },
        {
          date: '2026-07',
          title: 'Lighter on phones',
          description:
            'Phones now download images made for their size instead of the desktop ones.',
        },
      ],
      featured: true,
      startDate: '2026-03',
    },
    {
      slug: 'home-assistant',
      title: 'Home Assistant: Local-First Smart Home',
      description:
        'My self-hosted Home Assistant setup: a local-first smart home that now spans 1,500+ entities and 100 automations across 11 areas, with a room-first dashboard, solar and energy optimization, pool automation, cameras recorded locally, and secure remote access, all favouring reliability over novelty.',
      problem:
        'I wanted a smart home that removed friction from everyday life without turning the house into a gadget demo that only I could understand. That meant local control where possible, dashboards the whole household can use, and automations, including the energy and solar layer, that earn their place through reliability rather than novelty.',
      approach:
        'It runs on Home Assistant OS with a large ZHA Zigbee network, mobile presence, and a Lovelace dashboard organized around rooms. Beyond lighting, covers, gates, climate, alarm and reminders, it now runs a solar and energy layer on a Deye inverter and battery, shifting high-draw appliances (pool pump, car charger, water heater) onto real solar surplus and tracking the savings; pool filtration and heating on that same surplus; Reolink cameras with person and animal detection, recorded locally by Frigate; and secure remote access over a Cloudflare Tunnel (no open ports, 2FA, geo-block, rate limiting). The rule across every automation stays the same: if it adds complexity without clearly improving daily life, it does not stay.',
      technologies: [
        'Home Assistant OS',
        'Zigbee (ZHA)',
        'Frigate',
        'Reolink',
        'Cloudflare Tunnel',
        'Lovelace',
        'HACS',
      ],
      homeHero: {
        eyebrow: 'Smart home & energy',
        summary:
          'A self-hosted, local-first home across 1,500+ entities and 11 areas: a room-first dashboard, solar and energy optimization on a Deye inverter and battery, pool automation, and locally recorded cameras.',
        media: {
          src: haScreenshot,
          alt: 'Home Assistant dashboard screenshot',
          fit: 'cover',
        },
      },
      history: [
        {
          date: '2023-09',
          title: 'The first setup',
          description:
            'A self-hosted Home Assistant for the house, built to run locally.',
        },
        {
          date: '2026-07',
          title: 'Energy joins the rooms',
          description:
            'At 800+ entities, the setup already covered solar and energy, the pool, cameras and secure remote access.',
        },
        {
          date: '2026-12',
          title: '1,500+ entities and a new look',
          description:
            'Frigate records the cameras locally, a tablet on the wall has its own dashboard, and the main one has a new theme. The dashboards are now kept in version control.',
        },
      ],
      featured: true,
      startDate: '2023-09',
    },
    {
      slug: 'ai-chat-api',
      title: 'AI Chat API',
      description:
        'Serverless backend that powers the conversational assistant and Turnstile-protected email delivery for pedroduartek.com, running Gemma 4 on Cloudflare Workers AI and answering only from the content of this website.',
      problem:
        'I wanted the website assistant to answer from my real background, not from generic model guesses. The first version was a self-hosted .NET API with Ollama on a VPS. It worked, but it meant paying for and looking after a server just for a personal website.',
      approach:
        'I rewrote it as a small TypeScript Cloudflare Worker that calls Gemma 4 on Workers AI, with Llama 3.3 as backup. Its facts are built from the website content on every deploy, so the answers stay in step with the pages, and a fixed set of questions checks the answers before the model or the prompt changes. Streaming responses, Turnstile-verified email delivery, exact rate limits per visitor and structured logging are all there, it fits in the free plan, and a deploy is one command. Answers are faster and better than with the 1B model the server could run.',
      technologies: [
        'TypeScript',
        'Cloudflare Workers',
        'Workers AI',
        'Gemma 4',
        'Llama 3.3',
        'Durable Objects',
        'Cloudflare Turnstile',
        'Vitest',
      ],
      links: {
        github: 'https://github.com/pedroduartek/ai-chat-api',
      },
      homeHero: {
        eyebrow: 'Serverless AI backend',
        summary:
          'A Cloudflare Worker that keeps responses grounded with a small knowledge base, streams answers, and protects the contact flow with Turnstile verification.',
        media: {
          src: aiChatApiSlide,
          alt: 'Illustration of a chat conversation for the AI Chat API project',
          fit: 'cover',
          objectPosition: 'center',
        },
      },
      history: [
        {
          date: '2026-02',
          title: 'A .NET API with its own model',
          description:
            'ASP.NET Core with Ollama running Llama 3.2 1B in Docker containers, on a server I paid for and looked after. The facts were a file written by hand.',
        },
        {
          date: '2026-03',
          title: 'Streaming and a protected contact form',
          description:
            'Answers started to arrive word by word, and the API took over the emails of the contact form, protected by Cloudflare Turnstile.',
        },
        {
          date: '2026-12',
          title: 'A Cloudflare Worker with a larger model',
          description:
            'Rewritten in TypeScript, with no server and no monthly cost. Gemma 4 answers, Llama 3.3 is the backup, the facts come from the website content, and the chat remembers the conversation.',
        },
      ],
      featured: true,
      startDate: '2026-02',
    },
    {
      slug: 'casas-iluminadas',
      title: 'Casas Iluminadas',
      description:
        'A public, mobile-first map of decorated houses for Christmas and Halloween. Anyone can find the best-lit houses nearby, add a house with photos and short clips, rate it, comment, and get directions, with no account and no app to install. A yearly contest picks the best-lit house.',
      problem:
        'Every December people drive around looking for the houses that go all out with lights, but the good ones spread by word of mouth and are easy to miss. I wanted one place to find them on a map, built for a phone in a car at night, open to anyone without sign-up, and safe to run in public: resistant to spam and abuse, private by default, and free to host with no risk of a surprise bill.',
      approach:
        "It runs entirely on Cloudflare's free tier: a Worker serves the static frontend and the API, D1 stores houses, ratings and comments, and R2 stores the media. The frontend is plain HTML, CSS and ES modules with Leaflet, with no build step. Photos are resized and re-encoded on the phone and the server strips all metadata; clips of up to 5 seconds are recorded with the site's own camera or re-recorded from the gallery, which drops sound and location. Every write goes through Turnstile, per-network rate limits, a spam filter and community reports with a moderation board, and hard budget ceilings refuse uploads long before the free tier runs out. Link previews are generated per house, with its photo, rating and address. Each season runs a contest: ratings close on Christmas Eve or Halloween night, the winner is announced at once, and the map pins grow through 10 decoration levels as a house gets ratings, comments and shares.",
      technologies: [
        'Cloudflare Workers',
        'Cloudflare D1',
        'Cloudflare R2',
        'Turnstile',
        'TypeScript',
        'Leaflet',
        'Vitest',
      ],
      links: {
        demo: 'https://casasiluminadas.com',
        github: 'https://github.com/pedroduartek/casas-iluminadas',
      },
      homeHero: {
        eyebrow: 'Community map on the edge',
        summary:
          "A mobile-first map of decorated houses: in-browser camera, abuse protection and moderation, all on Cloudflare's free tier with hard budget ceilings.",
        media: {
          src: casasIluminadasScreenshot,
          alt: 'Casas Iluminadas on a phone: the homepage, the map, the list of houses nearby, and a house page',
          fit: 'cover',
          objectPosition: 'center top',
        },
      },
      history: [
        {
          date: '2026-12',
          title: 'Casas de Natal, the first version',
          description:
            'A map with plain pins, photos, ratings and comments, under a name that only worked for Christmas.',
        },
        {
          date: '2026-12',
          title: 'One name for both seasons',
          description:
            'It became Casas Iluminadas, with trees or pumpkins as pins that grow through 10 decoration levels.',
        },
        {
          date: '2026-12',
          title: 'A yearly contest',
          description:
            'A countdown, a public ranking and a winner, with a picture that each house can share.',
        },
      ],
      featured: true,
      startDate: '2026-12',
    },
    {
      slug: 'off-work',
      title: 'Off-Work',
      description:
        'A vacation booking app for small companies, built with my brother: workers ask for days off from their phone, and admins approve them with the balance, the team calendar and the on-call rota in view.',
      problem:
        'In many small companies vacations still live on paper, in messages or in a spreadsheet. Nobody is sure how many days are left, two people from the same group end up away at once, and the on-call rota is planned somewhere else.',
      approach:
        'One Cloudflare Worker serves the API, built with Hono, and the React app, with the data in D1 and a Durable Object per company for live updates. Each request shows the admin what matters for the decision: days left, who else is away and the on-call turns. The rota planner fills empty weeks fairly, the Portuguese national holidays are built in, and everything works in English and European Portuguese. One deployment can host several companies, each on its own subdomain.',
      technologies: [
        'React 19',
        'TypeScript',
        'Hono',
        'Cloudflare Workers',
        'Cloudflare D1',
        'Durable Objects',
        'Drizzle',
        'Vitest',
      ],
      links: {
        demo: 'https://offwork.pt',
      },
      homeHero: {
        eyebrow: 'Vacation booking app',
        summary:
          'Workers ask for days off from their phone, and admins approve them with the balance, the team calendar and the on-call rota in view.',
        media: {
          src: offWorkCalendar,
          alt: 'Off-Work team calendar with vacations and on-call turns of made-up people',
          fit: 'cover',
          objectPosition: 'left top',
        },
      },
      history: [
        {
          date: '2026-12',
          title: 'A server and a desktop app',
          description:
            'My brother started it with a .NET server and a separate app for the admin.',
        },
        {
          date: '2026-12',
          title: 'One web app for everyone',
          description:
            'I rewrote it as a single web app on Cloudflare that works on phones and computers, and we have kept adding to it since: half days, other absences, attachments and carried-over days.',
        },
      ],
      featured: true,
      startDate: '2026-12',
    },
    {
      slug: 'finplan',
      title: 'Finplan',
      description:
        'A household finance planner that replaces the usual budget spreadsheet: a monthly close, budget rules with a start date, scenarios, and a projection of net worth month by month.',
      problem:
        'A budget spreadsheet mixes what happened with what is planned, so changing an assumption rewrites the past and comparing two plans means copying the whole file. I wanted closed months to stay as history, every assumption to have a start date, and "what if" questions to be answered side by side, with the data under my control.',
      approach:
        'The data file stores only what was observed or decided, validated with Zod, and a pure projection engine derives everything else, so it is easy to test. A small Hono server reads and writes that one file atomically, with revision checks and backups. The React interface covers the monthly close, a year review against the plan, goals, loans with early repayment, scenarios and pattern charts. The same app runs on my own computer or as a Cloudflare Worker with the data in R2, where Cloudflare Access handles sign-in and the Worker checks the token again on every request.',
      technologies: [
        'React 19',
        'TypeScript',
        'Hono',
        'Zod',
        'Recharts',
        'Vite',
        'Cloudflare Workers',
        'Cloudflare R2',
        'Vitest',
      ],
      links: {
        github: 'https://github.com/pedroduartek/finplan',
      },
      homeHero: {
        eyebrow: 'Household finance planner',
        summary:
          'A planner that replaces the budget spreadsheet: closed months stay as history, assumptions have a start date, and scenarios project net worth side by side.',
        media: {
          src: finplanProjection,
          alt: 'Finplan projection screen with two scenarios, using made-up data',
          fit: 'cover',
          objectPosition: 'left top',
        },
      },
      history: [
        {
          date: '2026-11',
          title: 'A local app instead of a spreadsheet',
          description:
            'It started as an app that ran only on my computer, checked month by month against the spreadsheet it replaced.',
        },
        {
          date: '2026-12',
          title: 'The same app, also in the cloud',
          description:
            'The storage was separated from the rest, so the app also runs as a Cloudflare Worker behind Cloudflare Access, with a quick way to add an expense from the phone.',
        },
      ],
      featured: true,
      startDate: '2026-11',
    },
    {
      slug: 'prod-monitor',
      title: 'Production Monitor',
      description:
        'A synthetic-monitoring service that runs real end-to-end checks against all my production apps every day and emails a report: instantly when something breaks, and a weekly digest when everything is healthy.',
      problem:
        'I run several independent production apps (four public sites and the APIs behind them) and wanted to know they were actually working before a user told me otherwise, without paying for a monitoring SaaS or babysitting dashboards. The checks had to be real (a rendered page, a valid certificate, a live API) rather than a shallow ping, and the alerting had to stay quiet when all was well and be immediate when it was not.',
      approach:
        'I built it as a small .NET 10 console app, using Playwright for .NET, that GitHub Actions runs on a daily cron. It loads each site in a real browser and asserts it renders, verifies the Open Graph image resolves, checks that every TLS certificate still has at least two weeks of validity and every domain at least 30 days of registration, checks that the Casas Iluminadas map API returns data and that its admin area stays closed, and confirms the AI chat API is healthy indirectly through the chat launcher on the site, which only appears once the browser reaches the health endpoint. It then emails a report through the same Brevo account as the API (via MailKit): any failure alerts immediately and exits non-zero, while a passing run only emails once a week.',
      technologies: ['C#', '.NET 10', 'Playwright', 'MailKit', 'Brevo'],
      links: {
        github: 'https://github.com/pedroduartek/prod-monitor',
      },
      history: [
        {
          date: '2026-07',
          title: 'Daily checks of the sites',
          description:
            'The first version opened each site in a real browser and checked certificates. Domain registrations were added days later.',
        },
        {
          date: '2026-12',
          title: 'Casas Iluminadas joins the list',
          description:
            'The monitor now also checks its map API, its redirects and that its admin area stays closed.',
        },
      ],
      featured: false,
      startDate: '2026-07',
    },
  ]
}

export const projects = getProjects()
