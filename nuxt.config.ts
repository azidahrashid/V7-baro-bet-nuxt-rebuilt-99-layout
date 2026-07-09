export default defineNuxtConfig({
  compatibilityDate: '2026-07-10',
  srcDir: 'app/',
  devtools: { enabled: true },
  css: ['~/assets/css/extracted.css'],
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    head: {
      title: 'BAROBET Frontend Recreation',
      meta: [
        { name: 'description', content: 'Static Nuxt frontend recreation for BAROBET-style Korean gaming UI development/testing.' },
        { name: 'robots', content: 'noindex, nofollow' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/assets/barobet-mark.svg' }
      ]
    }
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
        '/sports/prematch',
        '/sports/live',
        '/casino',
        '/slot',
        '/games',
        '/games/bet365virtual',
        '/games/ntry',
        '/event',
        '/notice',
        '/support',
        '/guide',
        '/mypage'
      ]
    }
  },
  routeRules: {
    '/**': { prerender: true }
  },
  typescript: {
    strict: true
  }
})
