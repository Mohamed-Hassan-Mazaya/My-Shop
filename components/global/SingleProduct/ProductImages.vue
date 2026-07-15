<script setup>
import { Thumbs } from "swiper/modules";
const props = defineProps({
  product: { type: Object, required: true },
});
const thumbsSwiper = ref(null);
</script>

<template>
  <div class="product-imgs">
    <!-- main-images -->
    <div class="main-images mb-2">
      <BaseSwiper
        :modules="[Thumbs]"
        :slides="product.images"
        variant="main"
        :options="{
          pagination: false,
          navigation: false,
          thumbs: { swiper: thumbsSwiper },
        }"
        :showNavigation="false"
        :showPagination="false"
      >
        <template #slide="{ slide }">
          <div class="aspect-square bg-gray-100 py-5 px-3">
            <NuxtImg
              :src="slide"
              :alt="product.title"
              preset="cover"
              loading="lazy"
              class="object-cover w-full h-full"
            />
          </div>
        </template>
      </BaseSwiper>
    </div>
    <!-- thumbs-images -->
    <div class="thumbs-images">
      <BaseSwiper
        :slides="product.images"
        :options="{ slidesPerView: 5, spaceBetween: 10, loop: false }"
        @swiper="thumbsSwiper = $event"
        :showNavigation="false"
        :showPagination="false"
        variant="thumbs"
      >
        <template #slide="{ slide }">
          <div
            class="aspect-square bg-gray-100 overflow-hidden cursor-pointer p-2"
          >
            <NuxtImg
              :src="slide"
              :alt="product.title"
              preset="cover"
              loading="lazy"
              class="object-cover w-full h-full"
            />
          </div>
        </template>
      </BaseSwiper>
    </div>
  </div>
</template>

<style scoped>
.thumbs-images :deep(.swiper-slide) {
  border: 1px solid transparent;
  transition: 0.3s ease;
}
.thumbs-images :deep(.swiper-slide-thumb-active) {
  border: 1px solid var(--color-primary);
}
</style>
