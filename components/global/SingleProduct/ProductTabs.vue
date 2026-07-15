<script setup>
const props = defineProps({
  product: { type: Object, required: true },
});
</script>

<template>
  <div class="product-tabs mt-15">
    <Tabs value="0">
      <TabList class="bg-gray-100">
        <Tab value="0">{{ $t("description") }}</Tab>
        <Tab value="1">{{ $t("reviews") }}</Tab>
      </TabList>
      <TabPanels class="bg-gray-100">
        <TabPanel value="0">
          <p class="m-0">
            {{ product.description }}
          </p>
        </TabPanel>
        <TabPanel value="1">
          <div
            class="review-box py-3 not-last:border-b border-gray-200"
            v-for="review in product.reviews"
          >
            <div class="head flex items-center gap-3">
              <div
                class="user-icon flex items-center justify-center bg-gray-200 w-10 h-10 rounded-full text-xl text-primary"
              >
                <i class="pi pi-user"></i>
              </div>
              <h3 class="text-lg font-bold text-black">
                {{ review.reviewerName }}
              </h3>
              <span class="date text-sm text-gray-400">
                ({{ new Date(review.date).toLocaleDateString() }})
              </span>
            </div>
            <p class="m-0 my-2">
              {{ review.comment }}
            </p>
            <div class="rate">
              <span class="stars text-gray-300 text-lg">
                <i
                  v-for="star in 5"
                  :key="star"
                  :class="[
                    'pi pi-star-fill',
                    star <= Math.round(review.rating) ? ' text-yellow-400' : '',
                  ]"
                ></i>
              </span>
            </div>
          </div>
        </TabPanel>
      </TabPanels>
    </Tabs>
  </div>
</template>
