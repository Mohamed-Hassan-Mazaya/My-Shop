<script setup>
const router = useRouter();
const localePath = useLocalePath();
const searchQuery = ref("");

// Handle search action
const handleSearch = () => {
  if (searchQuery.value) {
    router.push(
      localePath({ path: "/search", query: { q: searchQuery.value.trim() } })
    );
  }
};
</script>

<template>
  <div class="search-box relative w-90 h-10">
    <input
      v-model="searchQuery"
      type="text"
      :placeholder="$t('SearchPlaceholder')"
      @keyup.enter="handleSearch"
      class="w-full h-full border border-gray-300 rounded-full px-4 focus:border-primary focus:outline-none"
    />
    <button
      @click="handleSearch"
      class="flex items-center absolute top-1/2 end-4 transform -translate-y-1/2 text-lg text-gray-500 hover:text-primary"
    >
      <i class="pi pi-search"></i>
    </button>
  </div>
</template>
