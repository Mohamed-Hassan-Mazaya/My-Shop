export const useSideCart = () => {
  const isSideCartOpen = useState("sidecart", () => false);
  const toggleSideCart = () => (isSideCartOpen.value = !isSideCartOpen.value);
  const closeSideCart = () => (isSideCartOpen.value = false);

  return { isSideCartOpen, toggleSideCart, closeSideCart };
};
