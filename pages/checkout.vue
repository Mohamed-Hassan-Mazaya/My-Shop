<script setup>
useHead({
  title: "Checkout",
});
</script>
<template>
  <div id="content">
    <div class="container">
      <div class="grid md:grid-cols-[1.5fr_1fr] gap-4">
        <CheckoutForm />
        <ClientOnly>
          <CartSummary />
        </ClientOnly>
      </div>
    </div>
  </div>
</template>
