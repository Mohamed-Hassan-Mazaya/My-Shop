// composables / useProductsPage.js;
// import { watch } from "vue";
// import { useProducts } from "./useProducts";
// import { usePagination } from "./usePagination";
// import { useRoute } from "vue-router";

export const useProductsPage = ({
  category = "",
  searchQuery = "",
  pageSize = 12,
} = {}) => {
  const route = useRoute();
  const { products, total, pending, error, fetchProducts } = useProducts();
  const pagination = usePagination({ totalItems: total, pageSize });

  const load = async () => {
    await fetchProducts({
      limit: pageSize,
      skip: pagination.skip.value,
      category,
      searchQuery,
    });
  };

  // Watch for page changes
  watch(
    () => route.query.page,
    async () => {
      pagination.setPage(Number(route.query.page) || 1);
      await fetchProducts({
        limit: pageSize,
        skip: pagination.skip.value,
        category,
        searchQuery,
      });
    }
  );

  return { products, total, pending, error, pagination, load };
};
