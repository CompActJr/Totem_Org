import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({

  runtimeConfig: {
    cookieSecure: true,
    apiBaseInternal: '',
    cookieDomain: '',
  },

  css: ['~/assets/css/main.css'],
  compatibilityDate: '2026-10-20',

  vite: {
    plugins: [tailwindcss()]
  },

  modules: [
    '@nuxt/image',
  ]
  
})
