import type { Route } from "./+types/home";
import Header from "~/components/header";
import Products from "~/components/products";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Grocery Store" },
    { name: "description", content: "Welcome to Grocery Store!" },
  ];
}

export default function Home() {
  return (
    <div className="flex flex-col items-center gap-10 w-full">
      <Header />
      <div className="flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-center text-green-950 font-fredoka text-5xl font-semibold tracking-tighter">
            Shop Products
          </h1>
          <p className="text-base font-semibold text-gray-500 tracking-tighter">
            Explore our wide selection of fresh produce, dairy, and more.
          </p>
        </div>
        <Products />
      </div>
    </div>
  );
}
