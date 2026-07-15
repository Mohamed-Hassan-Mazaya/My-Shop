<script setup>
import { getDiscountedPrice, formatCurrency } from "@/utils";
const props = defineProps({
  product: { type: Object, required: true },
});

const cart = useCart();
const quantity = ref(1);
</script>

<template>
  <div>
    <h2 class="product-title text-xl font-bold text-black my-2">
      {{ product.title }}
    </h2>
    <div class="rate">
      <span class="stars text-gray-300 text-lg">
        <i
          v-for="star in 5"
          :key="star"
          :class="[
            'pi pi-star-fill',
            star <= Math.round(product.rating) ? ' text-yellow-400' : '',
          ]"
        ></i>
      </span>
    </div>
    <div class="product-cost flex items-center gap-2">
      <div class="price text-gray-500 my-2">
        <span class="font-bold text-primary text-xl">
          {{ formatCurrency(getDiscountedPrice(product)) }}
        </span>
        <span class="line-through ms-2">{{
          formatCurrency(product.price)
        }}</span>
      </div>
      <div
        class="product-discount text-xs text-white bg-primary py-1 px-2 rounded-full"
      >
        {{ $t("discount") }} {{ product.discountPercentage }}%
      </div>
    </div>

    <ul class="border-t border-b border-gray-200 py-5 my-5">
      <li class="flex items-center text-lg">
        <span class="font-bold text-black">{{ $t("brand") }} : </span>
        <span class="text-gray-600 ms-1">{{ product.brand }}</span>
      </li>
      <li class="flex items-center text-lg">
        <span class="font-bold text-black">{{ $t("availability") }} : </span>
        <span class="text-gray-600 ms-1">{{ product.availabilityStatus }}</span>
      </li>
      <li class="flex items-center text-lg" v-if="product.stock > 0">
        <span class="font-bold text-black">{{ $t("stock") }} : </span>
        <span class="text-gray-600 ms-1">{{ product.stock }}</span>
      </li>
    </ul>
    <div class="flex items-center gap-3">
      <div class="flex items-center gap-3">
        <label class="text-lg font-bold text-black"
          >{{ $t("quantity") }}
        </label>
        <div class="quantity-box relative">
          <button
            class="text-gray-500 text-sm absolute top-1/2 -translate-y-1/2 start-5 hover:text-primary"
            @click="quantity > 1 ? quantity-- : quantity"
          >
            <i class="pi pi-minus"></i>
          </button>
          <input
            readonly
            type="text"
            v-model="quantity"
            class="w-35 h-10 border border-gray-300 rounded-full px-4 text-center text-lg focus:border-primary focus:outline-none hover"
          />
          <button
            class="text-gray-500 text-sm absolute top-1/2 -translate-y-1/2 end-5 hover:text-primary"
            @click="quantity++"
          >
            <i class="pi pi-plus"></i>
          </button>
        </div>
      </div>
      <div class="add-to-cart">
        <AddToCart :product="product" :quantity="quantity" variant="w-50" />
      </div>
    </div>
  </div>
</template>
