<template>
  <div class="banners pt-20 pb-10">
    <div class="container">
      <div class="grid md:grid-cols-3 gap-4">
        <div
          class="banner-item img-effect bg-gray-100 aspect-[395/295] overflow-hidden"
          aspec
          v-for="banner in banners"
          :key="banner.id"
        >
          <NuxtImg
            :src="banner.path"
            :alt="banner.title"
            preset="cover"
            loading="lazy"
            class="object-cover w-full h-full"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
const banners = [
  { id: 1, path: "/images/banner1.jpg", title: "Banner 1" },
  { id: 2, path: "/images/banner2.jpg", title: "Banner 2" },
  { id: 3, path: "/images/banner3.jpg", title: "Banner 3" },
];
</script>
