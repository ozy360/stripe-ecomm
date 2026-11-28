import SwiperCarouselClient from "../caurosel";
import { getAllProducts } from "@/app/products/products";

export default async function ProductsOne() {
  const products = await getAllProducts();

  if (products.length === 0) return null;

  return <SwiperCarouselClient items={products.slice(0, 5)} />;
}
