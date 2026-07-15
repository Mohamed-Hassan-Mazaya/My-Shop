<script setup>
const route = useRoute();
const query = route.query.q || "";

const { products, pagination, pending, error, load } = useProductsPage({
  searchQuery: query,
});

await load();
</script>

<template>
  <ProductsPage
    title="Search Results"
    :products="products"
    :pending="pending"
    :error="error"
    :pagination="pagination"
  />
</template>
