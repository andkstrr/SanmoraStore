import React from "react";
import { products } from "../data/data";
import { FaStar, FaRegHeart } from "react-icons/fa";
import { MdOutlineRemoveRedEye, MdAddShoppingCart } from "react-icons/md";

const ProductsGrid = () => {
  return (
    <>
      <div
        id="products"
        className="w-full flex flex-col items-center lg:px-20 px-5 py-20 bg-gray-100"
      >
        <p className="text-xl text-center text-theme-purple font-semibold mb-3">
          Browse Collection
        </p>
        <h1 className="lg:text-[42px] text-[32px] text-center font-semibold mb-12">
          Trending Products
        </h1>

        <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-1 justify-center items-center gap-6 mb-12">
          {products.map((item) => (
            <div
              id="product-card"
              key={item.id}
              className="group flex-col justify-center items-center gap-2 bg-white p-6 rounded-lg cursor-pointer relative"
            >
              <img src={item.img} alt={item.name} className="w-full" />
              <div
                id="icons-product-card"
                className="hidden group-hover:flex justify-center gap-3 absolute top-5 left-1/2 -translate-x-1/2 group-hover:transition ease-in duration-100"
              >
                <div className="bg-theme-purple hover:bg-theme-yellow text-white hover:text-black rounded-full p-2 hover:transition ease-in duration-100">
                  <MdOutlineRemoveRedEye />
                </div>
                <div className="bg-theme-purple hover:bg-theme-yellow text-white hover:text-black rounded-full p-2 hover:transition ease-in duration-100">
                  <MdAddShoppingCart />
                </div>
                <div className="bg-theme-purple hover:bg-theme-yellow text-white hover:text-black rounded-full p-2 hover:transition ease-in duration-100">
                  <FaRegHeart />
                </div>
              </div>
              <div className="flex flex-col justify-center items-center gap-3">
                <p className="text-lg text-center text-gray-500">
                  {item.category}
                </p>
                <p className="text-xl text-center text-black font-semibold">
                  {item.name}
                </p>
                <p className="text-lg text-center text-theme-purple font-semibold">
                  {item.price}
                </p>
              </div>
              <hr className="w-full border-t border-gray-200 my-3" />
              <div className="w-full flex justify-between items-center">
                <div className="flex items-center">
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                </div>
                <p className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-white text-xs font-semibold hover:transition ease-in duration-100">
                  SALE 14%
                </p>
              </div>
            </div>
          ))}
        </div>
        <button className="bg-theme-purple px-8 py-3 rounded-lg text-white font-semibold">VIEW MORE</button>
      </div>
    </>
  );
};

export default ProductsGrid;
