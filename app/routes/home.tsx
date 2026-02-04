import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Grocery App" },
    { name: "description", content: "Welcome to Grocery App!" },
  ];
}

export default function Home() {
  return (
    <div className="flex justify-center items-center h-screen">
      <h1 className="scroll-m-20 text-center text-7xl text-green-950 font-comic uppercase">
        Grocery Store
      </h1>
    </div>
  );
}
