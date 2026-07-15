<script setup>
const props = defineProps({
  label: { type: String, default: "" },
});
</script>
<template>
  <label class="text-sm font-medium text-gray-700">
    {{ label }}
  </label>
</template>
