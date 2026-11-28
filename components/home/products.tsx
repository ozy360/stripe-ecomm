import SwiperCarouselClient from "../caurosel";

export default async function ProductsOne() {
  let products = [];

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"}/api/products?isActive=true`,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) throw new Error("Failed to fetch products");

    const data = await res.json();
    console.log(data)
    if (Array.isArray(data)) {
      products = data;
    } else if (data.products) {
      products = data.products;
    }
  } catch (error) {
    console.error("Failed to fetch products", error);
  }

  return (
    products && (
      <SwiperCarouselClient items={products.splice(0, 5)} />
    )
  );
}
