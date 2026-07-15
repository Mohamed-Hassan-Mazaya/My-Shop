// Composable for handling pagination logic
export const usePagination = ({ totalItems = ref(0), pageSize = 12 } = {}) => {
  const route = useRoute();
  const router = useRouter();

  // Read initial page from URL
  const currentPage = ref(Number(route.query.page) || 1);

  // Total number of pages, automatically updates when totalItems or pageSize changes
  const pageCount = computed(() => Math.ceil(totalItems.value / pageSize));

  // Number of items to skip for the current page
  // Useful for API requests like /products?limit=12&skip=24
  const skip = computed(() => (currentPage.value - 1) * pageSize);

  // Function to set the page number, ensures it stays within bounds
  const setPage = (page) => {
    if (page >= 1 && page <= pageCount.value) {
      currentPage.value = page;

      // Update URL without reloading the page
      router.push({
        query: { ...route.query, page },
      });

      //scrol to top
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  // Go to the next page if not already at the last page
  const nextPage = () => setPage(currentPage.value + 1);

  // Go to the previous page if not already at the first page
  const prevPage = () => setPage(currentPage.value - 1);

  // Return the reactive values and functions to use in components
  return { currentPage, pageCount, skip, setPage, nextPage, prevPage };
};
