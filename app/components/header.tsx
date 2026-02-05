import { Link } from "react-router";
import { Button } from "./ui/button";
import banana from "../assets/banana.png";
import apple from "../assets/apple.png";
import carrot from "../assets/carrot.png";
import strawberry from "../assets/strawberry.png";
import potato from "../assets/potato.png";
import broccoli from "../assets/broccoli.png";

export default function Header() {
  return (
    <header className="flex items-center justify-center w-full max-w-400 mx-auto h-screen">
      <div className="relative">
        <div className="absolute -top-60 -left-60">
          <img src={banana} alt="Banana" className="w-48 h-48" />
        </div>
        <div className="absolute top-20 -left-96">
          <img src={broccoli} alt="Broccoli" className="w-44 h-44 -rotate-6" />
        </div>
        <div className="absolute -bottom-60 -left-40">
          <img src={carrot} alt="Carrot" className="w-60 h-60" />
        </div>
        <div className="flex flex-col items-center gap-4">
          <p className="text-xl font-comic uppercase text-gray-500">
            Welcome to
          </p>
          <h1 className="scroll-m-20 text-center text-8xl 3xl:text-9xl text-green-950 font-comic uppercase">
            Grocery Store
          </h1>
          <p className="text-center text-base font-bold tracking-tighter text-gray-500 max-w-md">
            A place to find fresh and quality groceries. We are committed to
            providing the best products for your needs.
          </p>
          <Button
            variant="outline"
            asChild
            className="text-xl font-bold tracking-tighter rounded-full text-white hover:text-white bg-green-800 hover:bg-green-800 hover:scale-105 border-none shadow-none"
          >
            <Link to="/products">Shop Now</Link>
          </Button>
        </div>
        <div className="absolute -top-72 -right-60">
          <img src={apple} alt="Apple" className="w-52 h-52 blur-xs" />
        </div>
        <div className="absolute top-0 -right-80">
          <img src={potato} alt="Potato" className="w-40 h-40" />
        </div>
        <div className="absolute -bottom-40 -right-40">
          <img src={strawberry} alt="Strawberry" className="w-80 h-80" />
        </div>
      </div>
      <div></div>
    </header>
  );
}
