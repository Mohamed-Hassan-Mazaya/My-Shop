<script setup>
import { getDiscountedPrice, formatCurrency } from "@/utils";
const { isSideCartOpen, closeSideCart } = useSideCart();
const localePath = useLocalePath();
const cart = useCart();

//to add class to the body if sidecart opened
useHead(() => ({
  bodyAttrs: {
    class: isSideCartOpen.value ? "body-overflow" : "",
  },
}));
</script>

<template>
  <!-- Overlay -->
  <div
    v-if="isSideCartOpen"
    class="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
    @click="closeSideCart"
  ></div>

  <!-- Sidebar -->
  <div
    :class="[
      'fixed start-0 top-0 bottom-0 h-dvh overflow-auto bg-white z-50 transition-[width] duration-300 ease-in-out shadow-lg',
      isSideCartOpen ? 'w-xs' : 'w-0',
    ]"
  >
    <div class="p-4 h-full">
      <button class="absolute top-4 end-4" @click="closeSideCart">
        <i class="pi pi-times"></i>
      </button>
      <div class="sidecart-content pt-6 h-full">
        <div
          v-if="cart.products.length"
          class="h-full flex flex-col justify-between"
        >
          <div class="sidecart-products">
            <ul class="">
              <li
                class="not-last:border-b group border-gray-100 py-3 flex items-start gap-2 relative"
                v-for="product in cart.products"
                :key="product.id"
              >
                <div class="p-img bg-gray-100">
                  <NuxtImg
                    :src="product.thumbnail"
                    :alt="product.title"
                    preset="cover"
                    loading="lazy"
                    width="50"
                    height="50"
                    class="border border-gray-200"
                  />
                </div>
                <div class="details">
                  <ul class="pe-4">
                    <li class="product-title">
                      <nuxtLink
                        :to="localePath(`/products/${product.id}`)"
                        class="text-xs text-gray-500 group-hover:text-primary"
                      >
                        {{ product.title }}
                      </nuxtLink>
                    </li>
                    <li class="product-price text-lg font-bold">
                      <span v-if="product.discountPercentage">
                        {{ formatCurrency(getDiscountedPrice(product)) }}
                      </span>
                      <span v-else>
                        {{ formatCurrency(product.price) }}
                      </span>
                    </li>
                    <li class="product-quantity text-xs">
                      x {{ product.quantity }}
                    </li>
                  </ul>
                </div>
                <div
                  class="close-btn absolute top-3 end-0 text-red-600 opacity-70 transition ease-in-out duration-300 hover:opacity-100"
                >
                  <button @click="cart.removeProduct(product.id)">
                    <i class="pi pi-trash"></i>
                  </button>
                </div>
              </li>
            </ul>
          </div>
          <div class="sidecart-footer py-2">
            <div
              class="sidecart-total text-lg font-bold flex justify-between items-center"
            >
              <span>{{ $t("total") }}</span>
              <span> {{ formatCurrency(cart.total) }}</span>
            </div>
            <div class="sidecart-actions mt-5">
              <NuxtLink
                :to="localePath('/cart')"
                @click="closeSideCart"
                class="bg-secondery flex items-center justify-center text-white rounded-full h-10 hover:bg-primary mb-3 capitalize"
                >{{ $t("viewCart") }}</NuxtLink
              >
              <NuxtLink
                :to="localePath('/checkout')"
                @click="closeSideCart"
                class="bg-primary flex items-center justify-center text-white rounded-full h-10 hover:bg-secondery capitalize"
                >{{ $t("checkout") }}</NuxtLink
              >
            </div>
          </div>
        </div>
        <div v-else class="flex flex-col items-center justify-center h-full">
          <span class="text-9xl text-gray-200">
            <i class="pi pi-shopping-cart"></i
          ></span>

          <p class="text-center text-gray-500 text-xl mt-3">
            {{ $t("emptyCart") }} !
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
