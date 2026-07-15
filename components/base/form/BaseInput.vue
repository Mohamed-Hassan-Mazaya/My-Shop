<script setup>
const props = defineProps({
  name: { type: String, required: true },
  label: { type: String, default: "" },
  type: { type: String, default: "text" },
  placeholder: { type: String, default: "" },
});

const { value, errorMessage } = useField(props.name);
</script>

<template>
  <div class="form-group flex flex-col gap-2 w-full">
    <BaseLabel :label="label" :for="name" />
    <input
      v-model="value"
      :id="name"
      :type="type"
      :placeholder="placeholder"
      :class="[
        'w-full border border-gray-300 rounded-full h-12 px-4 py-2 focus:outline-none focus:border-primary',
        errorMessage ? 'border-red-500' : '',
      ]"
    />

    <BaseError v-if="errorMessage">{{ errorMessage }}</BaseError>
  </div>
</template>
