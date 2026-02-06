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
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-3xl rounded-full flex items-center p-4 bg-gray-300/30 z-50 backdrop-blur-md">
      <div className="grid grid-cols-3 w-full">
        <div className="col-span-1 self-center">
          <Link
            to="/"
            className="flex items-center gap-2 text-3xl text-green-950 font-fredoka font-semibold tracking-tighter"
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 200 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0_1113_4865)">
                <path
                  d="M136 36C136 55.8823 119.882 72 100 72C80.1178 72 64 55.8823 64 36C64 16.1177 80.1178 0 100 0C119.882 0 136 16.1177 136 36Z"
                  fill="black"
                />
                <path
                  d="M4.38 62.6699C3.12 62.6699 1.87 62.6699 0.63 62.7699C0.212689 66.4419 0.00235673 70.1344 0 73.8299C0 128.83 44.77 173.45 100 173.45C101.26 173.45 102.5 173.45 103.75 173.36H105C157.91 170.76 200 127.21 200 73.8599C199.997 70.1647 199.79 66.4724 199.38 62.7999C146.47 65.3999 104.38 108.95 104.38 162.3C104.38 107.28 59.61 62.6699 4.38 62.6699Z"
                  fill="black"
                />
                <path
                  d="M105.1 175.33H103.61C103.031 175.33 102.44 175.35 101.843 175.369C101.233 175.39 100.616 175.41 100 175.41C76.5101 175.416 53.7366 167.322 35.5201 152.491C17.3035 137.661 4.75827 117.003 0 94C1 152.72 45.4 200 100 200C154.56 200 198.91 152.77 200 94.08C195.468 116.247 183.677 136.271 166.49 150.986C149.302 165.701 127.701 174.267 105.1 175.33Z"
                  fill="black"
                />
              </g>
              <defs>
                <clipPath id="clip0_1113_4865">
                  <rect width="200" height="200" fill="white" />
                </clipPath>
              </defs>
            </svg>
            Grocery
          </Link>
        </div>
        <div className="col-span-1 col-start-2 self-center justify-self-center">
          <ul className="flex items-center gap-4">
            {pages.map((page) => (
              <li key={page.name}>
                <Link
                  to={page.to}
                  className="text-base font-semibold tracking-tighter text-gray-500 hover:text-gray-950 ease-out duration-150"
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
            className="text-base font-semibold font-fredoka text-white bg-green-950 hover:bg-green-950 hover:scale-105 rounded-full shadow-none border-none"
          >
            <Link to="/cart">Bag (0)</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
