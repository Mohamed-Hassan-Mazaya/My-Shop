export const useCart = defineStore(
  "cart",
  () => {
    const products = ref([]);
    // Add product
    function addProduct(product, quantity = 1) {
      const existing = products.value.find((p) => p.id === product.id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        products.value.push({ ...product, quantity });
      }
    }

    // Remove product
    function removeProduct(id) {
      products.value = products.value.filter((p) => p.id !== id);
    }

    // Get total items
    const totalItems = computed(() => {
      return products.value.reduce(
        (total, product) => total + product.quantity,
        0
      );
    });

    // Get total price before discount
    const subTotal = computed(() => {
      const total = products.value.reduce(
        (sum, product) => sum + product.price * product.quantity,
        0
      );
      return parseFloat(total.toFixed(2));
    });

    //get total discount
    const totalDiscount = computed(() => {
      const total = products.value.reduce(
        (sum, product) =>
          sum +
          ((product.price * product.discountPercentage) / 100) *
            product.quantity,
        0
      );
      return parseFloat(total.toFixed(2));
    });

    // Get total price after discount
    const total = computed(() => {
      return subTotal.value - totalDiscount.value;
    });

    // clear cart
    function clearCart() {
      products.value = [];
    }

    return {
      products,
      addProduct,
      removeProduct,
      totalItems,
      total,
      subTotal,
      totalDiscount,
      clearCart,
    };
  },
  {
    persist: {
      storage: piniaPluginPersistedstate.localStorage(),
    },
  }
);
