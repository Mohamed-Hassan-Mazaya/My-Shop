<script setup>
const localePath = useLocalePath();
</script>
<template>
  <div class="flex flex-col items-center justify-center py-20 text-center">
    <span class="text-green-500 text-8xl mb-4">
      <i class="pi pi-check-circle"></i>
    </span>
    <h2 class="text-3xl font-bold mb-2">{{ $t("orderSuccess") }}</h2>
    <p class="text-gray-600 mb-6">
      {{ $t("order_success_message") }}
    </p>
    <BaseButton @click="$router.push(localePath('/'))" variant="w-40">
      {{ $t("shopNow") }}
    </BaseButton>
  </div>
</template>
