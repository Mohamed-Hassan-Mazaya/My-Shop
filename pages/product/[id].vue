<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useHttp } from "~/composables/useHttp";

const route = useRoute();
const { id } = route.params;
const { get } = useHttp();

const { data, pending, error } = await get(`/products/${id}`);
const product = computed(() => data.value ?? {});
</script>

<template>
  <div id="content">
    <div class="container">
      <BaseSpinner v-if="pending" />
      <BaseError v-else-if="error">{{ error.message }}</BaseError>
      <div v-else-if="!product">Product not found.</div>

      <div v-else class="single-products">
        <div class="grid grid-cols-2 gap-4">
          <ProductImages :product="product" />
          <ProductDetails :product="product" />
        </div>
        <ProductTabs :product="product" />
      </div>
    </div>
  </div>
</template>
