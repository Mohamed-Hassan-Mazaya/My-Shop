<script setup>
const features = computed(() => [
  {
    id: 1,
    icon: "pi pi-refresh",
    title: $t("appFeatures.freeReturns.title"),
    description: $t("appFeatures.freeReturns.description"),
  },
  {
    id: 2,
    icon: "pi pi-truck",
    title: $t("appFeatures.fastShipping.title"),
    description: $t("appFeatures.fastShipping.description"),
  },
  {
    id: 3,
    icon: "pi pi-credit-card",
    title: $t("appFeatures.securePayment.title"),
    description: $t("appFeatures.securePayment.description"),
  },
]);
</script>

<template>
  <div class="features py-5 mt-10">
    <div class="container">
      <div class="grid grid-cols-3 gap-4">
        <div
          class="feature-item px-2 py-4 flex justify-center"
          v-for="feature in features"
          :key="feature.id"
        >
          <div
            class="featIcon w-[50px] h-[50px] rounded-full bg-primary text-white flex items-center justify-center mb-2 me-2 text-2xl"
          >
            <i :class="feature.icon"></i>
          </div>
          <div class="featInfo">
            <h3 class="text-xl font-bold mb-2 text-black">
              {{ feature.title }}
            </h3>
            <p class="text-gray-600 text-sm">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
