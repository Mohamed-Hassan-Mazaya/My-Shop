<script setup>
const props = defineProps({
  product: { type: Object, required: true },
});

const localePath = useLocalePath();
</script>

<template>
  <div class="product-card border border-gray-100">
    <div class="product-image bg-gray-100 overflow-hidden">
      <NuxtLink
        :to="localePath(`/product/${product.id}`)"
        class="aspect-square img-effect p-4 flex"
      >
        <NuxtImg
          :src="product.thumbnail"
          :alt="product.title"
          preset="cover"
          loading="lazy"
          class="object-cover w-full h-full"
        />
      </NuxtLink>
      <div
        class="product-discount text-xs text-white bg-primary py-1 px-2 absolute top-2 start-2 rounded-full"
      >
        {{ $t("discount") }} {{ product.discountPercentage }}%
      </div>
    </div>
    <div class="product-info px-2 py-3">
      <div
        class="product-title text-lg font-bold text-black text-center line-clamp-1 hover:text-primary"
      >
        <NuxtLink :to="localePath(`/product/${product.id}`)">
          {{ product.title }}
        </NuxtLink>
      </div>

      <div class="product-price text-gray-500 text-center my-2">
        <span class="font-bold text-primary text-xl">
          {{ formatCurrency(getDiscountedPrice(product)) }}
        </span>
        <span class="line-through mx-2">{{
          formatCurrency(product.price)
        }}</span>
      </div>
      <AddToCart :product="product" variant="w-full" />
    </div>
  </div>
</template>
