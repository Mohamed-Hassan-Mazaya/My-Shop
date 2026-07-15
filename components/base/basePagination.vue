<script setup>
const props = defineProps({
  pagination: { type: Object, required: true },
});

// show pagination only if more than 1 page
const showPagination = computed(() => {
  return (props.pagination.pageCount?.value || 0) > 1;
});

// calculate visible pages with ellipses
const pagesToShow = computed(() => {
  const total = props.pagination.pageCount?.value || 0;
  const current = props.pagination.currentPage?.value || 1;
  const delta = 2;
  const range = [];
  const rangeWithDots = [];
  let last;

  for (let i = 1; i <= total; i++) {
    if (
      i === 1 ||
      i === total ||
      (i >= current - delta && i <= current + delta)
    ) {
      range.push(i);
    }
  }

  for (const page of range) {
    if (last) {
      if (page - last === 2) {
        rangeWithDots.push(last + 1);
      } else if (page - last > 2) {
        rangeWithDots.push("...");
      }
    }
    rangeWithDots.push(page);
    last = page;
  }

  return rangeWithDots;
});
</script>

<template>
  <div
    v-if="showPagination"
    class="flex items-center justify-center gap-2 mt-10 select-none"
  >
    <!-- Prev -->
    <button
      @click="pagination.prevPage"
      :disabled="pagination.currentPage.value === 1"
      class="px-3 py-1 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
    >
      {{ $t("previous") }}
    </button>

    <!-- Page Numbers -->
    <button
      v-for="page in pagesToShow"
      :key="String(page) + '-' + Math.random()"
      @click="typeof page === 'number' ? pagination.setPage(page) : null"
      :class="[
        'px-3 py-1 rounded-md border transition border-gray-300 hover:bg-gray-100',
        {
          'bg-primary text-white border-primary hover:bg-primary':
            page === pagination.currentPage.value,
          'cursor-default hover:bg-transparent': page === '...',
        },
      ]"
    >
      {{ page }}
    </button>

    <!-- Next -->
    <button
      @click="pagination.nextPage"
      :disabled="pagination.currentPage.value === pagination.pageCount.value"
      class="px-3 py-1 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
    >
      {{ $t("next") }}
    </button>
  </div>
</template>
