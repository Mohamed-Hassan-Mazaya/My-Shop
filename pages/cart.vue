<script setup>
const localePath = useLocalePath();
const cart = useCart();
useHead({
  title: "cart",
});
</script>

<template>
  <div id="content">
    <div class="container">
      <BaseHead>
        <template #title>
          {{ $t("cart") }}
        </template>
      </BaseHead>
      <ClientOnly>
        <template #fallback>
          <BaseSpinner />
        </template>

        <div
          v-if="cart.products.length"
          class="cart-content grid md:grid-cols-[2fr_1fr] gap-4"
        >
          <div
            class="cart-items shadow-[0_2px_10px_rgba(0,0,0,0.08)] p-4 rounded-2xl"
          >
            <div
              class="cart-item flex justify-between gap-4 py-4 not-last:border-b border-gray-100"
              v-for="product in cart.products"
              :key="product.id"
            >
              <div class="flex gap-4">
                <div class="img bg-gray-100">
                  <NuxtImg
                    :src="product.thumbnail"
                    :alt="product.title"
                    preset="cover"
                    loading="lazy"
                    width="80"
                    height="80"
                    class="border border-gray-200"
                  />
                </div>
                <div class="item-details">
                  <h3 class="product-title text-xl font-bold">
                    {{ product.title }}
                  </h3>
                  <p>
                    <span v-if="product.brand">{{ product.brand }} / </span>
                    <span> {{ product.availabilityStatus }} </span>
                  </p>
                </div>
              </div>
              <div class="totals flex items-center justify-end gap-5">
                <div class="quantity-box relative h-10">
                  <button
                    class="text-gray-500 text-sm absolute top-1/2 -translate-y-1/2 start-5 hover:text-primary"
                    @click="product.quantity > 1 ? quantity-- : quantity"
                  >
                    <i class="pi pi-minus"></i>
                  </button>
                  <input
                    readonly
                    type="text"
                    v-model="product.quantity"
                    class="w-35 h-10 border border-gray-300 rounded-full px-4 text-center text-lg focus:border-primary focus:outline-none hover"
                  />
                  <button
                    class="text-gray-500 text-sm absolute top-1/2 -translate-y-1/2 end-5 hover:text-primary"
                    @click="product.quantity++"
                  >
                    <i class="pi pi-plus"></i>
                  </button>
                </div>
                <div>
                  <p class="item-price text-lg font-bold w-35 flex justify-end">
                    {{ formatCurrency(getDiscountedPrice(product)) }}
                  </p>
                </div>
                <div
                  class="close-btn text-red-600 opacity-70 transition ease-in-out duration-300 hover:opacity-100"
                >
                  <button @click="cart.removeProduct(product.id)">
                    <i class="pi pi-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <!-- summary -->
          <CartSummary />
        </div>
        <div v-else class="flex flex-col items-center justify-center h-full">
          <span class="text-9xl text-gray-200">
            <i class="pi pi-shopping-cart"></i
          ></span>

          <p class="text-center text-gray-500 text-xl mt-3">
            {{ $t("emptyCart") }} !
          </p>
          <button
            @click="$router.push(localePath('/'))"
            class="bg-primary text-white py-2 px-4 w-50 h-10 my-4 rounded-full hover:bg-secondery"
          >
            {{ $t("shopNow") }}
          </button>
        </div>
      </ClientOnly>
    </div>
  </div>
</template>
