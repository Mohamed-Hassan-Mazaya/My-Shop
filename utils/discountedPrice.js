export function getDiscountedPrice(product) {
  if (!product?.price) return 0;
  const discount = product.discountPercentage || 0;
  return parseFloat(
    (product.price - (product.price * discount) / 100).toFixed(2)
  );
}
