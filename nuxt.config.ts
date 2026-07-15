// https://nuxt.com/docs/api/configuration/nuxt-config
import Aura from "@primeuix/themes/aura";
import tailwindcss from "@tailwindcss/vite";
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: [
    "primeicons/primeicons.css",
    "~/assets/styles/main.css",
    "~/assets/styles/fonts.css",
  ],
  image: {
    presets: {
      cover: {
        modifiers: {
          fit: "cover",
          quality: "80",
          format: "webp",
          placeholder: true,
        },
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  modules: [
    "@primevue/nuxt-module",
    "@nuxtjs/i18n",
    "@nuxt/image",
    "@pinia/nuxt",
    "pinia-plugin-persistedstate/nuxt",
    "@vee-validate/nuxt",
  ],
  primevue: {
    options: {
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: "dark",
          cssLayer: false,
        },
      },
    },
  },
  i18n: {
    strategy: "prefix_and_default",
    defaultLocale: "en",
    langDir: "locales/",
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      redirectOn: "root",
    },

    locales: [
      {
        code: "ar",
        file: "ar.json",
        name: "Arabic",
        language: "العربية",
        dir: "rtl",
      },
      {
        code: "en",
        file: "en.json",
        name: "English",
        language: "English",
        dir: "ltr",
      },
    ],
  },
  components: [
    {
      path: "~/components",
      pathPrefix: false,
    },
  ],
  runtimeConfig: {
    public: {
      apiBase: "https://dummyjson.com", // <-- هنا الـ base URL مركزي
    },
  },
  veeValidate: {
    autoImports: true,
  },
});
