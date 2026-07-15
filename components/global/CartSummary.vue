<script setup>
const cart = useCart();
const localePath = useLocalePath();
const route = useRoute();
</script>

<template>
  <div
    class="cart-summary md:sticky md:top-5 h-fit shadow-[0_2px_10px_rgba(0,0,0,0.08)] p-4 rounded-2xl bg-secondary"
  >
    <h3 class="text-lg font-bold mb-4">{{ $t("cartSummary") }}</h3>
    <div class="cart-subtotal flex justify-between mb-2">
      <span class="text-lg font-bold">{{ $t("subtotal") }}:</span>
      <span class="text-lg font-bold">{{ formatCurrency(cart.subTotal) }}</span>
    </div>
    <div class="cart-discount flex justify-between mb-2">
      <span class="text-lg font-bold">{{ $t("discount") }}:</span>
      <span class="text-lg font-bold">
        {{ formatCurrency(cart.totalDiscount) }}
      </span>
    </div>
    <div class="cart-total flex justify-between">
      <span class="text-lg font-bold">{{ $t("total") }}:</span>
      <span class="text-lg font-bold">
        {{ formatCurrency(cart.total) }}
      </span>
    </div>
    <button
      v-if="route.path !== localePath('/checkout')"
      @click="$router.push(localePath('/checkout'))"
      class="bg-primary text-white py-2 px-4 w-full h-10 my-5 rounded-full hover:bg-secondery"
    >
      {{ $t("checkout") }}
    </button>
  </div>
</template>
