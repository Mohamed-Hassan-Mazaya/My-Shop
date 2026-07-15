<template>
  <div>
    <HeroSlider />
    <ProductsComponent :title="$t('latestTitle')" :skip="95" link="/products" />
    <SmallBanners />
    <ProductsComponent
      :title="$t('Mobile Accessories')"
      category="mobile-accessories"
      link="/products/mobile-accessories"
    />
    <WideBanner />4
    <ProductsComponent
      :title="$t('Smartphones')"
      category="smartphones"
      link="/products/smartphones"
    />
    <ProductsComponent
      :title="$t('Laptops')"
      category="laptops"
      link="/products/laptops"
    />
    <AppFeatures />
  </div>
</template>

<script setup></script>
