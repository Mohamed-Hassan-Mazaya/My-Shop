<script setup>
const localePath = useLocalePath();

const footerLinks = computed(() => [
  { id: 1, title: $t("home"), path: "/" },
  { id: 2, title: $t("about"), path: "/about" },
  { id: 3, title: $t("latestTitle"), path: "/products" },
  { id: 4, title: $t("specialTitle"), path: "/products/specials" },
  { id: 5, title: $t("contact"), path: "/contact" },
]);
</script>

<template>
  <footer class="pt-10 bg-primary">
    <div class="container">
      <div class="footer-content">
        <div class="logo mx-auto w-fit">
          <NuxtLink :to="localePath('/')">
            <img
              src="/logo.svg"
              class="w-50 filter invert-100 brightness-0"
              alt="logo"
            />
          </NuxtLink>
        </div>
        <div class="footer-links py-3">
          <ul class="flex items-center justify-center gap-8">
            <li v-for="link in footerLinks" :key="link.id">
              <NuxtLink
                :to="localePath(link.path)"
                class="text-lg text-white font-bold capitalize hover:text-secondery"
                >{{ link.title }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="copyright text-center mt-4 border-t border-[#f5f5f544] py-4">
      <div class="container">
        <p class="text-sm text-white opacity-95">
          &copy; {{ $t("copyright") }} MH {{ new Date().getFullYear() }} .
        </p>
      </div>
    </div>
  </footer>
</template>
