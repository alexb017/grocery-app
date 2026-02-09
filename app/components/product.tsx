import { type ProductT } from "~/lib/types";
import { formatPrice, calculateDiscountedPrice } from "~/lib/utils";
import { Link } from "react-router";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import { Badge } from "./ui/badge";

export default function Product(product: ProductT) {
  const discountedPrice = product.discount
    ? calculateDiscountedPrice(product.price, product.discount)
    : product.price;
  return (
    <div className="relative">
      <Link
        to={`/products/${product.id}`}
        className="flex flex-col items-start bg-gray-100 rounded-4xl p-4"
      >
        {product.discount ? (
          <Badge
            variant="destructive"
            className="absolute top-4 left-4 bg-red-100 text-red-800 tracking-tighter"
          >
            <span className="font-semibold">-{product.discount}%</span>
            <i className="line-through ml-1">{formatPrice(product.price)}</i>
          </Badge>
        ) : null}
        <img
          src={product.image_url}
          alt={product.name}
          className="h-48 w-48 object-cover drop-shadow-xl"
        />
        <div className="absolute top-1/2 right-4 -translate-y-1/2 flex items-center h-9 bg-green-800 rounded-full px-4">
          <p className="text-xl text-yellow-400 font-dynapuff font-semibold tracking-tighter">
            {formatPrice(discountedPrice)}
            <small className="text-xs">/kg</small>
          </p>
        </div>
        <h2 className="text-xl text-green-950 leading-5 font-semibold tracking-tighter">
          {product.name}
        </h2>
        <p className="text-sm text-gray-400 font-semibold leading-3.5 tracking-tighter">
          {product.category}
        </p>
      </Link>
      <div className="absolute bottom-4 right-4 z-10">
        <Button
          size="sm"
          className="text-sm font-semibold tracking-tighter rounded-full cursor-pointer text-green-950 hover:text-white bg-gray-200 hover:scale-105 border-none shadow-none"
        >
          <Plus />
        </Button>
      </div>
    </div>
  );
}
