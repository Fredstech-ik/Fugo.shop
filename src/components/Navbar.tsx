import { useState } from "react";
import {
  RiMenuLine,
  RiCloseLine,
  RiSearch2Line,
  RiShoppingCart2Line,
} from "react-icons/ri";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-[#254d4d] text-white">
      <div className="container-custom flex items-center justify-between p-4">
        <a
          href="#home"
          className="flex items-center gap-2 text-xl font-bold"
        >
          <RiShoppingCart2Line className="text-2xl" />
          Fugo.shop
        </a>
        <ul className="hidden md:flex gap-8">
          <li>
            <a href="#home" className="hover:text-gray-200">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-gray-200">
              About
            </a>
          </li>
          <li>
            <a href="#product" className="hover:text-gray-200">
              Products
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-gray-200">
              Contact
            </a>
          </li>
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <div
            className={`flex items-center border-b transition-all duration-300 overflow-hidden ${
              searchOpen ? "w-60" : "w-0"
            }`}
          >
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none px-2 text-[#ffffff]"
            />
            <RiSearch2Line className="ml-2 cursor-pointer text-lg text-[#171717]" />
          </div>
          <button onClick={() => setSearchOpen((s) => !s)} className="p-2">
            <RiSearch2Line />
          </button>
        </div>

        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <RiCloseLine /> : <RiMenuLine />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`${menuOpen ? "block" : "hidden"} md:hidden bg-[#254d4d]`}
      >
        <ul className="flex flex-col items-center gap-6 py-6">
          <li>
            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className=" hover:text-gray-300"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className=" hover:text-gray-300"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#product"
              onClick={() => setMenuOpen(false)}
              className=" hover:text-gray-300"
            >
              Products
            </a>
          </li>
          <li>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className=" hover:text-gray-300"
            >
              Contacts
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
