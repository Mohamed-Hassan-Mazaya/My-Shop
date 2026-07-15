<script setup>
const { locale } = useI18n();
const currentDir = computed(() => (locale.value === "ar" ? "rtl" : "ltr"));
useHead({
  htmlAttrs: {
    lang: locale,
    dir: currentDir,
  },
});
</script>
<template>
  <div>
    <nuxt-layout>
      <Toast position="bottom-right" />
      <NuxtPage />
    </nuxt-layout>
  </div>
</template>
