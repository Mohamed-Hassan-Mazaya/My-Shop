<script setup>
import { useForm } from "vee-validate";
import { useCheckoutSchema } from "~/schema/checkoutSchema";
const cart = useCart();
const localePath = useLocalePath();
const toast = useToast();
const { t } = useI18n();
const countries = ref([
  {
    name: "Saudi Arabia",
    cities: ["Riyadh", "Makka", "Tabuk", "Jeddah", "Medina"],
  },
  {
    name: "Kuwait",
    cities: ["Kuwait City", "Al Jahra", "Hawalli"],
  },
  {
    name: "Qatar",
    cities: ["Doha", "Al Rayyan", "Al Wakrah"],
  },
]);
// to get the current values in the form
const { handleSubmit, values } = useForm({
  validationSchema: useCheckoutSchema(t),
  initialValues: {
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    address: "",
    country: "",
    city: "",
  },
});

// computed cities to be updated based on selected country
const filteredCities = computed(() => {
  const country = countries.value.find((c) => c.name === values.country);
  return country ? country.cities.map((name) => ({ name })) : [];
});

const onSubmit = handleSubmit((data) => {
  console.log("✅ Submitted:", data);

  // clear cart
  cart.clearCart();
  // show success message
  toast.add({
    severity: "success",
    summary: t("success"),
    detail: t("messages.order_success"),
    life: 3000,
  });
  // navigate to order success page
  navigateTo(localePath("/order-success"));
});
</script>

<template>
  <Form
    @submit="onSubmit"
    class="p-6 bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.08)] grid md:grid-cols-2 gap-4"
  >
    <BaseInput
      name="first_name"
      :label="$t('first_name')"
      type="text"
      :placeholder="$t('first_name')"
    />
    <BaseInput
      name="last_name"
      :label="$t('last_name')"
      type="text"
      :placeholder="$t('last_name')"
    />

    <BaseInput
      name="email"
      :label="$t('email')"
      type="email"
      :placeholder="$t('email')"
    />
    <BaseInput
      name="phone"
      :label="$t('phone')"
      type="text"
      :placeholder="$t('phone')"
    />
    <BaseInput
      name="address"
      :label="$t('address')"
      type="text"
      :placeholder="$t('address')"
    />
    <BaseSelect
      name="country"
      :label="$t('country')"
      :options="countries"
      :placeholder="$t('select_country')"
    />

    <BaseSelect
      name="city"
      :label="$t('city')"
      :options="filteredCities"
      :placeholder="$t('select_city')"
      :disabled="!values.country"
    />

    <BaseButton class="w-50 h-12 ms-auto col-span-full" type="submit">
      {{ $t("checkout") }}
    </BaseButton>
  </Form>
</template>
