import type { Route } from "./+types/about";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Grocery App - About" },
    {
      name: "description",
      content: "Learn more about Grocery App.",
    },
  ];
}

export default function About() {
  return (
    <div className="flex justify-center items-center h-screen">
      <h1 className="scroll-m-20 text-center text-7xl text-green-950 font-comic uppercase">
        Grocery Store / About
      </h1>
    </div>
  );
}
