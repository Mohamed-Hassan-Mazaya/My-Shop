<script setup>
const props = defineProps({
  name: { type: String, required: true },
  label: { type: String, default: "" },
  options: { type: Array, default: () => [] },
  placeholder: { type: String, default: "" },
  optionLabel: { type: String, default: "name" },
  optionValue: { type: String, default: "name" },
  disabled: { type: Boolean, default: false },
});

const { value, errorMessage } = useField(props.name);
</script>

<template>
  <div class="flex flex-col gap-1 mb-4">
    <BaseLabel :label="label" :for="name" />
    <Select
      v-model="value"
      :id="name"
      :options="options"
      :optionLabel="optionLabel"
      :optionValue="optionValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="[
        'w-full !border !border-gray-300 !h-12 !px-4 !py-2 !rounded-full flex items-center ',
        errorMessage ? '!border-red-500' : '',
      ]"
    />

    <BaseError v-if="errorMessage">{{ errorMessage }}</BaseError>
  </div>
</template>
