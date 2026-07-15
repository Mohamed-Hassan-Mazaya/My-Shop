<script setup>
const route = useRoute();
const { slug } = route.params;

const { products, pagination, pending, error, load } = useProductsPage({
  category: slug,
});
await load();
// Fetch categories and get name based on slug
const { get } = useHttp();
const { data: categories } = await get("/products/categories");

const categoryName = computed(() => {
  const match = categories.value?.find((c) => c.slug === slug);
  return match ? match.name : slug; // fallback to slug if not found
});
</script>

<template>
  <ProductsPage
    :title="categoryName"
    :products="products"
    :pending="pending"
    :error="error"
    :pagination="pagination"
  />
</template>
