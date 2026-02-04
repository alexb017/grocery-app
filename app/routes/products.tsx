import type { Route } from "./+types/products";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Grocery App - Products" },
    {
      name: "description",
      content: "Explore the products section of Grocery App.",
    },
  ];
}

export default function Products() {
  return (
    <div className="flex justify-center items-center h-screen">
      <h1 className="scroll-m-20 text-center text-7xl text-green-950 font-comic uppercase">
        Grocery Store / Products
      </h1>
    </div>
  );
}
