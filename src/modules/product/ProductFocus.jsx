import ProductSection from "../../components/sections/ProductSection";

export default function ProductFocus({ product, onAddToCart }) {
  return <ProductSection product={product} onAddToCart={onAddToCart} />;
}
