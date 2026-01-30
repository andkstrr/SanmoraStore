import React from "react";
import { FaSearch, FaHeart, FaShoppingCart } from "react-icons/fa";
import { FaXmark, FaBars, FaLocationDot, FaPhoneVolume } from "react-icons/fa6";
import { IoPerson } from "react-icons/io5";
import { MdMail } from "react-icons/md";
import { Link } from "react-scroll";

const Header = () => {
  return (
    <>
      <div
        id="header"
        className="hidden lg:flex w-full bg-theme-yellow lg:px-20 px-5 py-2 justify-between items-center"
      >
        <div className="hidden lg:flex justify-center items-center">
          <FaPhoneVolume className="mr-2" />
          <p className="text-md font-semibold">+62 879 1234 6789</p>
        </div>
        <div className="hidden lg:flex justify-center items-center">
          <FaLocationDot className="mr-2" />
          <p className="text-md font-semibold">
            Lorem ipsum dolor sit amet consectetur adipisicing elit street
          </p>
        </div>
        <div className="hidden lg:flex justify-center items-center">
          <MdMail className="mr-2" />
          <p className="text-md font-semibold">sanmorastore@company.co.id</p>
        </div>
      </div>

      <div className="w-full bg-gray-100 lg:px-20 px-5 py-5 flex justify-between items-center sticky top-0 z-50 shadow-md">
        <h1 className="lg:text-4xl md:text-3xl text-2xl font-semibold italic underline">
          Sanmora Store
        </h1>
        <div className="flex justify-center items-center gap-6">
          <ul className="hidden lg:flex justify-center items-center gap-8 text-lg font-medium">
            <li>
              <Link
                to="header"
                smooth={true}
                duration={500}
                className="cursor-pointer hover:text-theme-purple text-sm uppercase"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="category"
                smooth={true}
                duration={500}
                className="cursor-pointer hover:text-theme-purple text-sm uppercase"
              >
                Category
              </Link>
            </li>
            <li>
              <Link
                to="products"
                smooth={true}
                duration={500}
                className="cursor-pointer hover:text-theme-purple text-sm uppercase"
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                to="testimonials"
                smooth={true}
                duration={500}
                className="cursor-pointer hover:text-theme-purple text-sm uppercase"
              >
                Testimonials
              </Link>
            </li>
            <li>
              <Link
                to="footer"
                smooth={true}
                duration={500}
                className="cursor-pointer hover:text-theme-purple text-sm uppercase"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex justify-center items-center gap-6">
          <FaSearch className="lg:text-xl text-md cursor-pointer hover:text-theme-purple" />
          <IoPerson className="lg:text-2xl text-md cursor-pointer hover:text-theme-purple" />
          <FaHeart className="lg:text-2xl text-md cursor-pointer hover:text-theme-purple" />
          <FaShoppingCart className="lg:text-2xl text-md cursor-pointer hover:text-theme-purple" />
        </div>
      </div>
    </>
  );
};

export default Header;
