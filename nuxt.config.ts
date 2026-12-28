export default defineNuxtConfig({
  compatibilityDate: '2026-12-28',

  modules: ['@nuxt/content'],

  ssr: true,

  app: {
    head: {
      title: 'damdam.dev le blog de Damien',
      htmlAttrs: {
        lang: 'fr',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Le site personnel de Damien Tailhades, front-end developer. Articles, notes et projets.' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.png' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Shantell+Sans:ital,wght,BNCE,INFM,SPAC@0,300..800,-20,60,61.5;1,300..800,-20,60,61.5&display=swap',
        },
      ],
    },
  },

  css: ['~/assets/colors-variables.css', '~/assets/typeset.min.css'],

  components: true,

  content: {},

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
      ignore: ['/articles/**', '/notes/**'],
    },
  },
})
