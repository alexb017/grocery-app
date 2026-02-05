import type { Route } from "./+types/home";
import Header from "~/components/header";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Grocery Store" },
    { name: "description", content: "Welcome to Grocery Store!" },
  ];
}

export default function Home() {
  return (
    <div className="flex flex-col items-center gap-20 w-full">
      <Header />
    </div>
  );
}
