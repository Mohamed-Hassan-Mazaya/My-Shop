<script setup>
const localePath = useLocalePath();

const props = defineProps({
  title: { type: String, required: true },
  link: { type: String, required: true },
  limit: { type: Number, default: 10 },
  skip: { type: Number, default: 0 },
  category: { type: String, default: "" },
});

const { products, pending, error, fetchProducts } = useProducts();
await fetchProducts({
  limit: props.limit,
  skip: props.skip,
  category: props.category,
});
</script>

<template>
  <div class="latest-products py-10">
    <div class="container">
      <BaseHead class="justify-between">
        <template #title>{{ title }}</template>
        <template #readMore>
          <NuxtLink
            :to="localePath(link)"
            class="text-gray-400 hover:text-primary"
            >{{ $t("viewMore") }}</NuxtLink
          >
        </template>
      </BaseHead>

      <BaseSpinner v-if="pending" />
      <BaseError v-else-if="error">{{ error.message }} </BaseError>

      <BaseProductsSlider v-else :products="products">
        <template #slide="{ slide }">
          <ProductCard :product="slide" />
        </template>
      </BaseProductsSlider>
    </div>
  </div>
</template>
