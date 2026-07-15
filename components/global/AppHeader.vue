<script setup>
const { locales, setLocale } = useI18n();
const localePath = useLocalePath();
//sidecart
const { toggleSideCart } = useSideCart();
//to get the totals items of the cart
const cart = useCart();

//nav header data
const navLinks = computed(() => [
  { id: 1, title: $t("home"), path: "/" },
  { id: 2, title: $t("about"), path: "/about" },
  { id: 3, title: $t("latestTitle"), path: "/products" },
  { id: 4, title: $t("Laptops"), path: "/products/laptops" },
  { id: 5, title: $t("Smartphones"), path: "/products/smartphones" },
  { id: 6, title: $t("Tablets"), path: "/products/tablets" },
  {
    id: 7,
    title: $t("Mobile Accessories"),
    path: "/products/mobile-accessories",
  },
  {
    id: 8,
    title: $t("Mens Watches"),
    path: "/products/mens-watches",
  },

  { id: 9, title: $t("contact"), path: "/contact" },
]);
</script>

<template>
  <div class="header">
    <div class="top-nav">
      <div class="container">
        <div class="flex items-center justify-between py-3">
          <div class="logo">
            <NuxtLink :to="localePath('/')">
              <img src="/logo.svg" class="w-40" alt="logo" />
            </NuxtLink>
          </div>
          <SearchBox />
          <div class="nav-tools flex items-center">
            <ul
              class="tools-list list-none p-0 m-0 flex items-center text-2xl gap-5 text-gray-400"
            >
              <li>
                <NuxtLink to="" class="wishlist hover:text-primary">
                  <i class="pi pi-heart"></i>
                </NuxtLink>
              </li>
              <li>
                <div
                  class="user hover:text-primary cursor-pointer transition-all duration-300 ease-in-out"
                >
                  <i class="pi pi-user"></i>
                </div>
              </li>
              <li>
                <button
                  @click="toggleSideCart"
                  class="hover:text-primary relative"
                >
                  <i class="pi pi-shopping-cart"></i>
                  <ClientOnly
                    ><span
                      class="cart-count text-xs absolute top-[-8px] right-[-8px] bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center"
                      >{{ cart.totalItems || 0 }}</span
                    ></ClientOnly
                  >
                </button>
              </li>
              <li>
                <div class="language-tool ms-3">
                  <button
                    class="flex items-center text-lg text-gray-400 hover:text-primary"
                    v-for="locale in locales"
                    :key="locale.code"
                    @click="setLocale(locale.code)"
                  >
                    {{ locale.code !== $i18n.locale ? locale.language : "" }}
                  </button>
                </div>
              </li>
            </ul>
          </div>
          <ClientOnly>
            <SideCart />
            <template #fallback>
              <div class="fixed w-0 h-dvh hidden"></div>
            </template>
          </ClientOnly>
        </div>
      </div>
    </div>
    <div class="down-nav bg-primary">
      <div class="container">
        <div class="flex items-center justify-between py-3">
          <ul
            class="menu-list flex items-center justify-center w-full gap-8 list-none p-0 m-0 text-white text-lg font-medium capitalize"
          >
            <li v-for="link in navLinks" :key="link.id">
              <NuxtLink :to="localePath(link.path)" class="hover:text-secondery"
                >{{ link.title }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
