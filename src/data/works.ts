// Trabalhos reais (produtos). Textos (tagline/summary/role) vêm do i18n em
// `works.<id>.*`; stack, componentes e cover são dados fixos aqui.
import { landing as infiniderCover } from "../assets/works/infinider";
import { landing as chavettaCover } from "../assets/works/chavetta";
import { landing as teamManagerCover } from "../assets/works/team-manager";
import { landing as kesiaCover } from "../assets/works/kesia";
import { landing as miniLinkCover } from "../assets/works/mini-link";
import { landing as reactStepFlowCover } from "../assets/works/react-step-flow";
import { landing as clipHistoryCover } from "../assets/works/ubuntu-clip-history";
import { landing as dailyHealthyGoalsCover } from "../assets/works/daily-healthy-goals";
import { landing as packFlowCover } from "../assets/works/pack-flow";

export interface WorkComponent {
  id: string;
  nameKey: string;
  descKey: string;
  // Chips fixos (ex.: stack técnica, usada pelo Infinider) ou, para chips que
  // precisam de tradução, uma chave i18n que resolve um array de strings.
  stack?: string[];
  tagsKey?: string;
  link?: string;
  linkLabelKey?: string;
}

export interface WorkRepo {
  id: string;
  url: string;
  labelKey: string;
}

// Categoria define o selo do trabalho e a seção em que ele aparece em /work.
export type WorkCategory = "product" | "openSource" | "client";

// Ordem das seções em /work.
export const workCategories: WorkCategory[] = ["product", "openSource", "client"];

// Chave i18n do selo de cada categoria.
const typeKeys: Record<WorkCategory, string> = {
  product: "works.type",
  openSource: "works.typeOpenSource",
  client: "works.typeClient",
};

export const workTypeKey = (work: Work): string => typeKeys[work.category];

export interface Work {
  id: string;
  name: string;
  route: string;
  year: string;
  category: WorkCategory;
  liveUrl?: string;
  // Rótulo do botão de liveUrl (padrão: "Ver ao vivo"), ex.: "Ver no npm".
  liveLabelKey?: string;
  // Repositórios públicos do código, exibidos como botões no topo do case.
  repos?: WorkRepo[];
  taglineKey: string;
  summaryKey: string;
  roleKey: string;
  // Título da grade de componentes (padrão: "Módulos do sistema").
  modulesTitleKey?: string;
  stack: string[];
  components: WorkComponent[];
  cover: string;
}

const works: Work[] = [
  {
    id: "infinider",
    name: "Infinider",
    route: "/work/infinider",
    year: "2024",
    category: "product",
    taglineKey: "works.infinider.tagline",
    summaryKey: "works.infinider.summary",
    roleKey: "works.infinider.role",
    stack: [
      "React",
      "TypeScript",
      "NestJS",
      "TypeORM",
      "MySQL",
      "WebSocket",
      "React Query",
      "Vite",
      "Design System",
    ],
    components: [
      {
        id: "backend",
        nameKey: "works.infinider.components.backend.name",
        descKey: "works.infinider.components.backend.desc",
        stack: ["NestJS", "TypeORM", "MySQL", "WebSocket", "RBAC"],
      },
      {
        id: "manager",
        nameKey: "works.infinider.components.manager.name",
        descKey: "works.infinider.components.manager.desc",
        stack: ["React", "React Query", "Vite"],
        link: "https://fast-food-manager-frontend.vercel.app/login",
        linkLabelKey: "works.infinider.components.liveLabel",
      },
      {
        id: "landing",
        nameKey: "works.infinider.components.landing.name",
        descKey: "works.infinider.components.landing.desc",
        stack: ["React", "Vite"],
        link: "https://fast-food-landing-page-frontend.vercel.app/",
        linkLabelKey: "works.infinider.components.liveLabel",
      },
      {
        id: "webOrder",
        nameKey: "works.infinider.components.webOrder.name",
        descKey: "works.infinider.components.webOrder.desc",
        stack: ["React", "React Query"],
        link: "https://fast-food-web-order-frontend.vercel.app/",
        linkLabelKey: "works.infinider.components.liveLabel",
      },
      {
        id: "designSystem",
        nameKey: "works.infinider.components.designSystem.name",
        descKey: "works.infinider.components.designSystem.desc",
        stack: ["Atomic Design", "React", "TypeScript", "Tailwind", "Storybook"],
        link: "https://www.npmjs.com/package/@fast-food/design-system",
        linkLabelKey: "works.infinider.components.npmLabel",
      },
    ],
    cover: infiniderCover,
  },
  {
    id: "chavetta",
    name: "Chavetta",
    route: "/work/chavetta",
    year: "2025",
    category: "product",
    liveUrl: "https://property-manager-frontend-eight.vercel.app/",
    taglineKey: "works.chavetta.tagline",
    summaryKey: "works.chavetta.summary",
    roleKey: "works.chavetta.role",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "Axios",
      "Zod",
      "REST API",
    ],
    components: [
      {
        id: "listings",
        nameKey: "works.chavetta.components.listings.name",
        descKey: "works.chavetta.components.listings.desc",
        tagsKey: "works.chavetta.components.listings.tags",
      },
      {
        id: "crm",
        nameKey: "works.chavetta.components.crm.name",
        descKey: "works.chavetta.components.crm.desc",
        tagsKey: "works.chavetta.components.crm.tags",
      },
      {
        id: "agenda",
        nameKey: "works.chavetta.components.agenda.name",
        descKey: "works.chavetta.components.agenda.desc",
        tagsKey: "works.chavetta.components.agenda.tags",
      },
      {
        id: "finance",
        nameKey: "works.chavetta.components.finance.name",
        descKey: "works.chavetta.components.finance.desc",
        tagsKey: "works.chavetta.components.finance.tags",
      },
      {
        id: "rent",
        nameKey: "works.chavetta.components.rent.name",
        descKey: "works.chavetta.components.rent.desc",
        tagsKey: "works.chavetta.components.rent.tags",
      },
      {
        id: "marketing",
        nameKey: "works.chavetta.components.marketing.name",
        descKey: "works.chavetta.components.marketing.desc",
        tagsKey: "works.chavetta.components.marketing.tags",
      },
    ],
    cover: chavettaCover,
  },
  {
    id: "team-manager",
    name: "Kit de Gestão de Equipes",
    route: "/work/team-manager",
    year: "2025",
    category: "product",
    liveUrl: "https://team-manager-frontend-sigma.vercel.app/",
    taglineKey: "works.teamManager.tagline",
    summaryKey: "works.teamManager.summary",
    roleKey: "works.teamManager.role",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "RBAC",
      "Multi-tenant",
      "Relatórios PDF",
    ],
    components: [
      {
        id: "organization",
        nameKey: "works.teamManager.components.organization.name",
        descKey: "works.teamManager.components.organization.desc",
        tagsKey: "works.teamManager.components.organization.tags",
      },
      {
        id: "routine",
        nameKey: "works.teamManager.components.routine.name",
        descKey: "works.teamManager.components.routine.desc",
        tagsKey: "works.teamManager.components.routine.tags",
      },
      {
        id: "people",
        nameKey: "works.teamManager.components.people.name",
        descKey: "works.teamManager.components.people.desc",
        tagsKey: "works.teamManager.components.people.tags",
      },
      {
        id: "performance",
        nameKey: "works.teamManager.components.performance.name",
        descKey: "works.teamManager.components.performance.desc",
        tagsKey: "works.teamManager.components.performance.tags",
      },
      {
        id: "tracking",
        nameKey: "works.teamManager.components.tracking.name",
        descKey: "works.teamManager.components.tracking.desc",
        tagsKey: "works.teamManager.components.tracking.tags",
      },
    ],
    cover: teamManagerCover,
  },
  {
    id: "kesia",
    name: "Portfólio · Kesia Silva",
    route: "/work/kesia",
    year: "2025",
    category: "client",
    liveUrl: "https://portfolio-kesia-silva.vercel.app/",
    taglineKey: "works.kesia.tagline",
    summaryKey: "works.kesia.summary",
    roleKey: "works.kesia.role",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "i18next",
      "Responsivo",
    ],
    components: [
      {
        id: "hero",
        nameKey: "works.kesia.components.hero.name",
        descKey: "works.kesia.components.hero.desc",
        tagsKey: "works.kesia.components.hero.tags",
      },
      {
        id: "projects",
        nameKey: "works.kesia.components.projects.name",
        descKey: "works.kesia.components.projects.desc",
        tagsKey: "works.kesia.components.projects.tags",
      },
      {
        id: "journey",
        nameKey: "works.kesia.components.journey.name",
        descKey: "works.kesia.components.journey.desc",
        tagsKey: "works.kesia.components.journey.tags",
      },
      {
        id: "contact",
        nameKey: "works.kesia.components.contact.name",
        descKey: "works.kesia.components.contact.desc",
        tagsKey: "works.kesia.components.contact.tags",
      },
    ],
    cover: kesiaCover,
  },
  {
    id: "mini-link",
    name: "mini-link",
    route: "/work/mini-link",
    year: "2026",
    category: "product",
    liveUrl: "https://mini-link-frontend-eta.vercel.app/",
    repos: [
      {
        id: "backend",
        url: "https://github.com/JoseEduardoMartins/mini-link-backend",
        labelKey: "works.miniLink.repos.backend",
      },
      {
        id: "frontend",
        url: "https://github.com/JoseEduardoMartins/mini-link-frontend",
        labelKey: "works.miniLink.repos.frontend",
      },
    ],
    taglineKey: "works.miniLink.tagline",
    summaryKey: "works.miniLink.summary",
    roleKey: "works.miniLink.role",
    stack: [
      "NestJS",
      "TypeORM",
      "MySQL / TiDB",
      "React",
      "TypeScript",
      "React Query",
      "Tailwind CSS",
      "shadcn/ui",
      "Recharts",
      "Swagger",
    ],
    components: [
      {
        id: "shortener",
        nameKey: "works.miniLink.components.shortener.name",
        descKey: "works.miniLink.components.shortener.desc",
        tagsKey: "works.miniLink.components.shortener.tags",
      },
      {
        id: "redirect",
        nameKey: "works.miniLink.components.redirect.name",
        descKey: "works.miniLink.components.redirect.desc",
        tagsKey: "works.miniLink.components.redirect.tags",
      },
      {
        id: "analytics",
        nameKey: "works.miniLink.components.analytics.name",
        descKey: "works.miniLink.components.analytics.desc",
        tagsKey: "works.miniLink.components.analytics.tags",
      },
      {
        id: "saas",
        nameKey: "works.miniLink.components.saas.name",
        descKey: "works.miniLink.components.saas.desc",
        tagsKey: "works.miniLink.components.saas.tags",
      },
      {
        id: "admin",
        nameKey: "works.miniLink.components.admin.name",
        descKey: "works.miniLink.components.admin.desc",
        tagsKey: "works.miniLink.components.admin.tags",
      },
    ],
    cover: miniLinkCover,
  },
  {
    id: "react-step-flow",
    name: "react-step-flow",
    route: "/work/react-step-flow",
    year: "2026",
    category: "openSource",
    liveUrl: "https://www.npmjs.com/package/@jose-eduardo-martins/react-step-flow",
    liveLabelKey: "works.labels.viewNpm",
    repos: [
      {
        id: "source",
        url: "https://github.com/JoseEduardoMartins/react-step-flow",
        labelKey: "works.labels.repoSource",
      },
    ],
    taglineKey: "works.reactStepFlow.tagline",
    summaryKey: "works.reactStepFlow.summary",
    roleKey: "works.reactStepFlow.role",
    modulesTitleKey: "works.labels.featuresTitle",
    stack: [
      "React 19",
      "TypeScript",
      "Floating UI",
      "useSyncExternalStore",
      "tsup",
      "Vitest",
      "Storybook",
      "semantic-release",
    ],
    components: [
      {
        id: "headless",
        nameKey: "works.reactStepFlow.components.headless.name",
        descKey: "works.reactStepFlow.components.headless.desc",
        tagsKey: "works.reactStepFlow.components.headless.tags",
      },
      {
        id: "slots",
        nameKey: "works.reactStepFlow.components.slots.name",
        descKey: "works.reactStepFlow.components.slots.desc",
        tagsKey: "works.reactStepFlow.components.slots.tags",
      },
      {
        id: "flows",
        nameKey: "works.reactStepFlow.components.flows.name",
        descKey: "works.reactStepFlow.components.flows.desc",
        tagsKey: "works.reactStepFlow.components.flows.tags",
      },
      {
        id: "persistence",
        nameKey: "works.reactStepFlow.components.persistence.name",
        descKey: "works.reactStepFlow.components.persistence.desc",
        tagsKey: "works.reactStepFlow.components.persistence.tags",
      },
      {
        id: "a11y",
        nameKey: "works.reactStepFlow.components.a11y.name",
        descKey: "works.reactStepFlow.components.a11y.desc",
        tagsKey: "works.reactStepFlow.components.a11y.tags",
      },
    ],
    cover: reactStepFlowCover,
  },
  {
    id: "ubuntu-clip-history",
    name: "ubuntu-clip-history",
    route: "/work/ubuntu-clip-history",
    year: "2026",
    category: "openSource",
    repos: [
      {
        id: "source",
        url: "https://github.com/JoseEduardoMartins/ubuntu-clip-history",
        labelKey: "works.labels.repoSource",
      },
    ],
    taglineKey: "works.clipHistory.tagline",
    summaryKey: "works.clipHistory.summary",
    roleKey: "works.clipHistory.role",
    modulesTitleKey: "works.labels.featuresTitle",
    stack: [
      "GJS",
      "GNOME Shell",
      "Clutter / St",
      "D-Bus",
      "GPaste",
      "Wayland",
      "gettext",
      "GitHub Actions",
    ],
    components: [
      {
        id: "integration",
        nameKey: "works.clipHistory.components.integration.name",
        descKey: "works.clipHistory.components.integration.desc",
        tagsKey: "works.clipHistory.components.integration.tags",
      },
      {
        id: "paste",
        nameKey: "works.clipHistory.components.paste.name",
        descKey: "works.clipHistory.components.paste.desc",
        tagsKey: "works.clipHistory.components.paste.tags",
      },
      {
        id: "picker",
        nameKey: "works.clipHistory.components.picker.name",
        descKey: "works.clipHistory.components.picker.desc",
        tagsKey: "works.clipHistory.components.picker.tags",
      },
      {
        id: "privacy",
        nameKey: "works.clipHistory.components.privacy.name",
        descKey: "works.clipHistory.components.privacy.desc",
        tagsKey: "works.clipHistory.components.privacy.tags",
      },
      {
        id: "quality",
        nameKey: "works.clipHistory.components.quality.name",
        descKey: "works.clipHistory.components.quality.desc",
        tagsKey: "works.clipHistory.components.quality.tags",
      },
    ],
    cover: clipHistoryCover,
  },
  {
    id: "daily-healthy-goals",
    name: "Daily Healthy Goals",
    route: "/work/daily-healthy-goals",
    year: "2026",
    category: "product",
    repos: [
      {
        id: "backend",
        url: "https://github.com/JoseEduardoMartins/daily-healthy-goals-backend",
        labelKey: "works.labels.repoBackend",
      },
      {
        id: "frontend",
        url: "https://github.com/JoseEduardoMartins/daily-healthy-goals-frontend",
        labelKey: "works.labels.repoFrontend",
      },
    ],
    taglineKey: "works.dailyHealthyGoals.tagline",
    summaryKey: "works.dailyHealthyGoals.summary",
    roleKey: "works.dailyHealthyGoals.role",
    stack: [
      "NestJS",
      "TypeORM",
      "MySQL",
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Stripe",
      "i18next",
      "Docker",
    ],
    components: [
      {
        id: "checkin",
        nameKey: "works.dailyHealthyGoals.components.checkin.name",
        descKey: "works.dailyHealthyGoals.components.checkin.desc",
        tagsKey: "works.dailyHealthyGoals.components.checkin.tags",
      },
      {
        id: "goals",
        nameKey: "works.dailyHealthyGoals.components.goals.name",
        descKey: "works.dailyHealthyGoals.components.goals.desc",
        tagsKey: "works.dailyHealthyGoals.components.goals.tags",
      },
      {
        id: "plans",
        nameKey: "works.dailyHealthyGoals.components.plans.name",
        descKey: "works.dailyHealthyGoals.components.plans.desc",
        tagsKey: "works.dailyHealthyGoals.components.plans.tags",
      },
      {
        id: "guest",
        nameKey: "works.dailyHealthyGoals.components.guest.name",
        descKey: "works.dailyHealthyGoals.components.guest.desc",
        tagsKey: "works.dailyHealthyGoals.components.guest.tags",
      },
      {
        id: "admin",
        nameKey: "works.dailyHealthyGoals.components.admin.name",
        descKey: "works.dailyHealthyGoals.components.admin.desc",
        tagsKey: "works.dailyHealthyGoals.components.admin.tags",
      },
    ],
    cover: dailyHealthyGoalsCover,
  },
  {
    id: "pack-flow",
    name: "PackFlow",
    route: "/work/pack-flow",
    year: "2026",
    category: "product",
    taglineKey: "works.packFlow.tagline",
    summaryKey: "works.packFlow.summary",
    roleKey: "works.packFlow.role",
    stack: [
      "NestJS",
      "TypeORM",
      "MySQL",
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "React Query",
      "Zustand",
      "Zod",
    ],
    components: [
      {
        id: "sales",
        nameKey: "works.packFlow.components.sales.name",
        descKey: "works.packFlow.components.sales.desc",
        tagsKey: "works.packFlow.components.sales.tags",
      },
      {
        id: "stock",
        nameKey: "works.packFlow.components.stock.name",
        descKey: "works.packFlow.components.stock.desc",
        tagsKey: "works.packFlow.components.stock.tags",
      },
      {
        id: "credit",
        nameKey: "works.packFlow.components.credit.name",
        descKey: "works.packFlow.components.credit.desc",
        tagsKey: "works.packFlow.components.credit.tags",
      },
      {
        id: "purchasing",
        nameKey: "works.packFlow.components.purchasing.name",
        descKey: "works.packFlow.components.purchasing.desc",
        tagsKey: "works.packFlow.components.purchasing.tags",
      },
      {
        id: "access",
        nameKey: "works.packFlow.components.access.name",
        descKey: "works.packFlow.components.access.desc",
        tagsKey: "works.packFlow.components.access.tags",
      },
    ],
    cover: packFlowCover,
  },
];

export default works;
