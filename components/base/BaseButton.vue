<script setup>
const props = defineProps({
  variant: { type: String, default: "" },
});
</script>

<template>
  <button
    :class="[
      `bg-primary text-white py-2 px-4 rounded-full hover:bg-secondery transition ${variant}`,
    ]"
  >
    <slot></slot>
  </button>
</template>
