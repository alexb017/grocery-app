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
    <nav className="fixed top-0 left-0 w-full h-20 flex items-center px-10">
      <div className="grid grid-cols-3 w-full">
        <div className="col-span-1 self-center">
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl uppercase text-green-950 font-comic"
          >
            <img src={logo} alt="grocery logo" className="block w-9" />
            Grocery Store
          </Link>
        </div>
        <div className="col-span-1 col-start-2 self-center justify-self-center">
          <ul className="flex items-center gap-8">
            {pages.map((page) => (
              <li key={page.name}>
                <Link
                  to={page.to}
                  className="text-base font-bold uppercase tracking-tighter text-green-950 hover:text-green-950/65 ease-out duration-150"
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
            variant="outline"
            className="text-base font-normal font-comic text-white hover:text-white rounded-full border-none bg-green-500 hover:bg-green-950 shadow-none hover:scale-105 ease-out duration-150"
          >
            <Link to="/cart">Bag (0)</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
