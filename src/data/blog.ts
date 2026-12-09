export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  categoryId: string
  date: string
  intro: string[]
  outro: string[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: "best-free-hosting-tools",
    title: "Best free hosting tools for developers",
    excerpt:
      "Eleven hosting and deployment services with genuinely useful free tiers — from global CDNs and edge platforms to single-command static publishing.",
    categoryId: "hosting",
    date: "2026-12-09",
    intro: [
      "Hosting is usually the first bill a side project meets, and it is also the easiest one to avoid. Every service in this list ships a real free tier that can run a portfolio, a documentation site, an MVP or a small production service — not just a short trial.",
      "The list below is drawn from the DeveloperResources directory. Each entry states what is included at no cost and whether a credit card is needed, so you can compare the free offers before you sign up anywhere.",
    ],
    outro: [
      "Pick the host that matches how you deploy: a CDN-backed platform if you ship a frontend, an edge runtime if you run serverless functions, and a single-command publisher if you just need a static site online fast.",
      "Before going live, check the sleep policy, bandwidth allowance and what happens when the free allowance runs out — those three limits decide whether a free tier survives real traffic.",
    ],
  },
  {
    slug: "best-free-ai-tools",
    title: "Best free AI tools for developers",
    excerpt:
      "Sixteen AI and machine-learning services with free tiers — hosted model APIs, evaluations, tracing and coding agents you can try without paying first.",
    categoryId: "ai",
    date: "2026-12-09",
    intro: [
      "AI tooling splits into two jobs: running models, and checking that they behave. This list covers both — hosted inference APIs with free allowances, evaluation and tracing platforms, and coding agents with a free way in.",
      "The list below is drawn from the DeveloperResources directory. Each entry states what is included at no cost and whether a credit card is needed, so you can compare the free offers before you sign up anywhere.",
    ],
    outro: [
      "Start with the hosted API that fits your model choice, add tracing or evaluation once the prototype works, and only then think about a paid plan.",
      "Free model catalogs rotate, so confirm the current free models and rate limits on the provider's pricing page before building a demo around one of them.",
    ],
  },
  {
    slug: "best-free-auth-tools",
    title: "Best free auth tools for developers",
    excerpt:
      "Eight authentication and user-management services with free tiers — hosted sign-in, SSO, passwordless flows and B2B identity for your next app.",
    categoryId: "auth",
    date: "2026-12-09",
    intro: [
      "Authentication is the feature every app needs and nobody wants to build from scratch. These eight services handle sign-up, sign-in, sessions and user management, and each one offers a free tier that covers small projects and prototypes.",
      "The list below is drawn from the DeveloperResources directory. Each entry states what is included at no cost and whether a credit card is needed, so you can compare the free offers before you sign up anywhere.",
    ],
    outro: [
      "Choose by the shape of your app: prebuilt UI components if you want sign-in done this afternoon, enterprise features like SSO and SCIM if you sell to companies, and an open-source option if you want to self-host later.",
      "Check the free plan's monthly-active-user limit and whether social login or SSO sits behind the paywall — those are the two limits that force an upgrade first.",
    ],
  },
]
