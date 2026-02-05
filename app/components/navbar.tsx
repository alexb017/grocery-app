import { Link } from "react-router";
import { Button } from "./ui/button";
import logo from "../assets/logo.svg";

const pages = [
  { name: "Home", to: "/" },
  { name: "Products", to: "/products" },
  { name: "About", to: "/about" },
  { name: "Contact", to: "/contact" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-4xl rounded-full flex items-center p-5 bg-gray-300/30 z-50 backdrop-blur-md">
      <div className="grid grid-cols-3 w-full">
        <div className="col-span-1 self-center">
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl uppercase text-green-950 font-comic"
          >
            <img src={logo} alt="grocery logo" className="block w-9" />
            Grocery
          </Link>
        </div>
        <div className="col-span-1 col-start-2 self-center justify-self-center">
          <ul className="flex items-center gap-5">
            {pages.map((page) => (
              <li key={page.name}>
                <Link
                  to={page.to}
                  className="text-base font-bold tracking-tighter text-gray-500 hover:text-gray-800 ease-out duration-150"
                >
                  {page.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-1 col-start-3 justify-self-end">
          <Button
            asChild
            className="text-xl font-normal font-comic text-white hover:text-white rounded-full bg-green-950 hover:bg-green-950 hover:scale-105"
          >
            <Link to="/cart">Bag (0)</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
