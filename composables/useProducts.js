import { useHttp } from "./useHttp";

export const useProducts = () => {
  const { get } = useHttp();

  const products = ref([]);
  const total = ref(0);
  const pending = ref(false);
  const error = ref(null);

  const fetchProducts = async ({
    limit = 12,
    skip = 0,
    category = "",
    searchQuery = "",
  } = {}) => {
    pending.value = true;
    error.value = null;

    // Determine endpoint and params
    let endpoint = searchQuery?.trim()
      ? "/products/search"
      : category
      ? `/products/category/${category}`
      : "/products";

    const params = searchQuery?.trim()
      ? { q: searchQuery.trim(), limit, skip }
      : { limit, skip };

    try {
      const response = await get(endpoint, params);

      // Map data and total safely
      products.value = response.data.value?.products ?? [];
      total.value = response.data.value?.total ?? products.value.length;

      // Set error if API returned one
      if (response.error?.value) error.value = response.error.value;
    } catch (err) {
      // Handle network or unexpected errors
      error.value = err;
      products.value = [];
      total.value = 0;
    } finally {
      pending.value = false;
    }
  };

  return { products, total, pending, error, fetchProducts };
};
