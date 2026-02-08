import { type ProductT } from "~/lib/types";
import { formatPrice } from "~/lib/utils";

export default function Product(product: ProductT) {
  return (
    <div className="flex flex-col items-center border-b-2 border-gray-300 rounded-4xl pb-4">
      <h2 className="text-xl text-green-950 font-semibold tracking-tighter">
        {product.name}
      </h2>
      <div className="relative">
        <img
          src={product.image_url}
          alt={product.name}
          className="h-48 w-48 object-cover drop-shadow-xl"
        />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 bg-gray-500/30 backdrop-blur-md rounded-full py-2 px-3">
          <p className="text-xl text-white font-fredoka font-semibold tracking-tighter">
            {formatPrice(product.price)}
          </p>
        </div>
      </div>
      <p className="text-sm font-semibold text-gray-400 tracking-tighter">
        {product.supplier}
      </p>
    </div>
  );
}
