<script setup>
const { products, pagination, pending, error, load } = useProductsPage();
await load();
</script>

<template>
  <ProductsPage
    :title="$t('latestTitle')"
    :products="products"
    :pending="pending"
    :error="error"
    :pagination="pagination"
  />
</template>
