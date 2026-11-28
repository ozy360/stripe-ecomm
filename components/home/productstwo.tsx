import SwiperCarouselClient from "../caurosel";
import { getAllProducts } from "@/app/products/products";

export default async function ProductsTwo() {
  const products = await getAllProducts();

  if (products.length <= 5) return null;

  return <SwiperCarouselClient items={products.slice(5, 10)} />;
}
