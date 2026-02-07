import Product from "./product";
import products from "~/assets/products";
import { type ProductT } from "~/lib/types";

export default function Products() {
  const onlyEightProducts: ProductT[] = products.slice(0, 8);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {onlyEightProducts.map((product) => (
        <Product key={product.id} {...product} />
      ))}
    </div>
  );
}
