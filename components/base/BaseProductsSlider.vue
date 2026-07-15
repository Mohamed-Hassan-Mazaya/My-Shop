<script setup>
import { Navigation, Pagination, Autoplay } from "swiper/modules";
const props = defineProps({
  products: { type: Array, required: true }, // Array of product objects
});
</script>

<template>
  <div class="products-slider">
    <BaseSwiper
      :slides="products"
      :modules="[Navigation, Pagination, Autoplay]"
      :options="{
        spaceBetween: 20,
        autoplay: { delay: 3000 },
        loop: true,

        breakpoints: {
          0: {
            slidesPerView: 2,
            spaceBetween: 10,
          },
          640: {
            slidesPerView: 2,
            spaceBetween: 15,
          },
          991: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
          1280: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
        },
      }"
      variant=""
    >
      <template #slide="{ slide }">
        <slot name="slide" :slide="slide"></slot>
      </template>
    </BaseSwiper>
  </div>
</template>
