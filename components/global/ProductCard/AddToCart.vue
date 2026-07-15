<script setup>
const cart = useCart();
const { t } = useI18n();
const toast = useToast();
const props = defineProps({
  product: { type: Object, required: true },
  quantity: { type: Number, default: 1 },
  variant: { type: String, default: "" },
});

const addToCart = () => {
  cart.addProduct(props.product, props.quantity);
  toast.add({
    severity: "success",
    summary: t("success"),
    detail: t("messages.added_to_cart"),
    life: 3000,
  });
};
</script>

<template>
  <div class="add-to-cart">
    <BaseButton @click="addToCart" :variant="variant">
      <i class="pi pi-shopping-cart"></i> {{ $t("addToCart") }}</BaseButton
    >
  </div>
</template>
