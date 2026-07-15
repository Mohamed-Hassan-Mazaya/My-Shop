<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const props = defineProps({
  slides: { type: Array, required: true },
  modules: { type: Array, default: () => [] },
  options: { type: Object, default: () => ({}) },
  variant: { type: String, default: "default" },
  showNavigation: { type: Boolean, default: true },
  showPagination: { type: Boolean, default: true },
});

const paginationRef = ref(null);
const nextRef = ref(null);
const prevRef = ref(null);
</script>

<template>
  <div class="relative">
    <Swiper
      :modules="modules"
      :pagination="{ el: paginationRef, clickable: true }"
      :navigation="{ nextEl: nextRef, prevEl: prevRef }"
      v-bind="options"
      @swiper="$emit('swiper', $event)"
      :class="['base-swiper', variant]"
    >
      <SwiperSlide v-for="(slide, index) in slides" :key="index">
        <slot name="slide" :slide="slide" :index="index"></slot>
      </SwiperSlide>
    </Swiper>
    <div
      v-if="showPagination"
      ref="paginationRef"
      class="swiper-pagination"
    ></div>
    <div
      v-if="showNavigation"
      ref="prevRef"
      class="swiper-button-prev custom-navSlider"
    >
      <i class="pi pi-angle-left"></i>
    </div>
    <div
      v-if="showNavigation"
      ref="nextRef"
      class="swiper-button-next custom-navSlider"
    >
      <i class="pi pi-angle-right"></i>
    </div>
  </div>
</template>
