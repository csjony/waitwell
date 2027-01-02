// The staff dashboard. A single-page app: `nuxt generate` writes static files that talk to the
// API over tRPC, or, built with WAITWELL_DEMO=1, to the in-browser demo backend.
export default defineNuxtConfig({
  compatibilityDate: "2026-12-01",
  ssr: false,
  devtools: { enabled: false },
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL ?? "/",
    head: {
      htmlAttrs: { lang: "en" },
      title: "Waitwell staff dashboard",
      meta: [{ name: "viewport", content: "width=device-width, initial-scale=1" }],
    },
  },
  css: ["~/assets/main.css"],
  runtimeConfig: {
    public: {
      apiBase: process.env.WAITWELL_API ?? "http://localhost:3000",
      demo: process.env.WAITWELL_DEMO === "1",
      slug: process.env.WAITWELL_LOCATION ?? "harbour-street",
    },
  },
  typescript: { strict: true },
});
