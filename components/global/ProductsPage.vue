<script setup>
const props = defineProps({
  title: { type: String },
  products: { type: Array },
  pending: { type: Boolean },
  error: { type: Object },
  pagination: { type: Object },
});
</script>

<template>
  <div id="content">
    <div class="container">
      <BaseSpinner v-if="pending" />
      <BaseError v-else-if="error">{{ error.message }}</BaseError>
      <div v-else-if="!products.length">No products found.</div>

      <div v-else class="page-content">
        <BaseHead
          ><template #title>{{ title }}</template></BaseHead
        >

        <div
          class="products-row grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4"
        >
          <ProductCard
            v-for="product in products"
            :key="product.id"
            :product="product"
          />
        </div>

        <BasePagination v-if="pagination" :pagination="pagination" />
      </div>
    </div>
  </div>
</template>
