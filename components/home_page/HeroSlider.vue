<script setup>
import { Navigation, Pagination, Autoplay } from "swiper/modules";
const slides = computed(() => [
  { image: "/images/hero1.jpg", title: $t("heroSlider.sliderTitle_1") },
  { image: "/images/hero2.jpg", title: $t("heroSlider.sliderTitle_2") },
]);
</script>

<template>
  <div class="hero-slider">
    <BaseSwiper
      :slides="slides"
      :modules="[Navigation, Pagination, Autoplay]"
      :options="{
        slidesPerView: 1,
        autoplay: { delay: 3000 },
        loop: true,
      }"
      variant="hero"
    >
      <template #slide="{ slide, index }">
        <div class="relative">
          <div class="aspect-[16/9] bg-gray-100">
            <NuxtImg
              :src="slide.image"
              :alt="slide.title"
              preset="cover"
              :loading="index === 0 ? 'eager' : 'lazy'"
              class="object-cover w-full h-full"
            />
          </div>

          <div class="absolute top-1/2 -translate-y-1/2 w-full text-center">
            <h1 class="text-4xl font-bold text-white">{{ slide.title }}</h1>
          </div>
        </div>
      </template>
    </BaseSwiper>
  </div>
</template>
