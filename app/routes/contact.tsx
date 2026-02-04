import type { Route } from "./+types/contact";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Grocery App - Contact" },
    {
      name: "description",
      content: "Get in touch with the Grocery App team.",
    },
  ];
}

export default function Contact() {
  return (
    <div className="flex justify-center items-center h-screen">
      <h1 className="scroll-m-20 text-center text-7xl text-green-950 font-comic uppercase">
        Grocery Store / Contact
      </h1>
    </div>
  );
}
