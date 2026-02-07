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
    <header className="flex items-center justify-center w-full max-w-7xl mx-auto py-56">
      <div className="relative">
        <div className="absolute -top-40 -left-48">
          <img src={banana} alt="Banana" className="w-40 h-40 drop-shadow-xl" />
        </div>
        <div className="absolute top-30 -left-60">
          <img
            src={broccoli}
            alt="Broccoli"
            className="w-32 h-32 -rotate-16 drop-shadow-xl"
          />
        </div>
        <div className="absolute -bottom-52 -left-28">
          <img src={carrot} alt="Carrot" className="w-48 h-48 drop-shadow-xl" />
        </div>
        <div className="flex flex-col items-center gap-4">
          <p className="text-base font-semibold tracking-tighter text-gray-500">
            Welcome to our store!
          </p>
          <h1 className="scroll-m-20 text-center text-8xl 3xl:text-9xl text-green-950 font-fredoka font-semibold tracking-tighter">
            Grocery Store
          </h1>
          <p className="text-center text-base font-semibold tracking-tighter text-gray-500 max-w-md">
            A place to find fresh and quality groceries. We are committed to
            providing the best products for your needs.
          </p>
          <Button
            variant="outline"
            asChild
            className="text-base font-semibold tracking-tighter rounded-full text-white hover:text-white bg-green-800 hover:bg-green-800 hover:scale-105 border-none shadow-none"
          >
            <Link to="/products">Shop Now</Link>
          </Button>
          <div className="flex flex-col items-center mt-4">
            <p className="text-sm font-semibold tracking-tighter text-gray-400">
              Trusted by thousands of customers worldwide.
            </p>
            <ul className="flex items-center gap-4">
              <li className="text-sm text-gray-400 font-semibold tracking-tighter">
                <span className="text-xl text-yellow-500">100k+</span> Happy
                Customers
              </li>
              <li className="text-sm text-gray-400 font-semibold tracking-tighter">
                <span className="text-xl text-yellow-500">500+</span> Products
              </li>
              <li className="text-sm text-gray-400 font-semibold tracking-tighter">
                <span className="text-xl text-yellow-500">4.9/5</span> Customer
                Rating
              </li>
              <li className="text-sm text-gray-400 font-semibold tracking-tighter">
                <span className="text-xl text-yellow-500">24/7</span> Support
              </li>
            </ul>
          </div>
        </div>
        <div className="absolute -top-40 -right-40">
          <img src={apple} alt="Apple" className="w-40 h-40 drop-shadow-xl" />
        </div>
        <div className="absolute top-10 -right-72">
          <img src={potato} alt="Potato" className="w-40 h-40 drop-shadow-xl" />
        </div>
        <div className="absolute -bottom-52 -right-40">
          <img
            src={strawberry}
            alt="Strawberry"
            className="w-64 h-64 drop-shadow-xl"
          />
        </div>
      </div>
      <div></div>
    </header>
  );
}
