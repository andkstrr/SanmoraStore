import React from "react";
import cat1 from "../assets/cat1.jpg";
import cat2 from "../assets/cat2.jpg";
import cat3 from "../assets/cat3.jpg";
import cat4 from "../assets/cat4.jpg";
import cat5 from "../assets/cat5.jpg";

const Category = () => {
  return (
    <>
      <div
        id="category"
        className="w-full bg-gray-100 lg:px-20 px-5 py-20 flex lg:flex-row flex-col justify-center items-center gap-20 lg:gap-20"
      >
        <div className="lg:w-[15%] w-full flex flex-col justify-center lg:items-start items-center gap-5">
          <h1 className="text-theme-purple text-xl font-semibold text-center">
            Favorites item
          </h1>

          <h1 className="text-black font-semibold text-[42px] leading-12.5 text-start">
            Popular Category
          </h1>

          <button className="bg-theme-purple hover:bg-theme-yellow text-white hover:text-black hover:transition ease-in duration-100 transform hover:scale-105 px-8 py-3 rounded-lg font-semibold mt-15">
            VIEW ALL
          </button>
        </div>

        <div className="lg:w-[85%] w-full grid lg:grid-cols-5 md:grid-cols-3 grid-cols-2 justify-center items-start gap-10">
          <div className="flex flex-col justify-center items-center gap-6">
            <img
              src={cat1}
              alt="Portable Speaker"
              className="rounded-full cursor-pointer"
            />
            <h1 className="text-black text-xl text-center font-semibold  cursor-pointer hover:text-theme-purple">
              Portable Speaker
            </h1>
          </div>
          <div className="flex flex-col justify-center items-center gap-6">
            <img
              src={cat2}
              alt="Air Conditioners"
              className="rounded-full cursor-pointer"
            />
            <h1 className="text-black text-xl text-center font-semibold  cursor-pointer hover:text-theme-purple">
              Air Conditioners
            </h1>
          </div>
          <div className="flex flex-col justify-center items-center gap-6">
            <img
              src={cat3}
              alt="EV Charging Cable"
              className="rounded-full cursor-pointer"
            />
            <h1 className="text-black text-xl text-center font-semibold  cursor-pointer hover:text-theme-purple">
              EV Charging Cable
            </h1>
          </div>
          <div className="flex flex-col justify-center items-center gap-6">
            <img
              src={cat4}
              alt="DVD Player Slot"
              className="rounded-full cursor-pointer"
            />
            <h1 className="text-black text-xl text-center font-semibold  cursor-pointer hover:text-theme-purple">
              DVD Player Slot
            </h1>
          </div>
          <div className="flex flex-col justify-center items-center gap-6">
            <img
              src={cat5}
              alt="360 Camera"
              className="rounded-full cursor-pointer"
            />
            <h1 className="text-black text-xl text-center font-semibold  cursor-pointer hover:text-theme-purple">
              360 Camera
            </h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Category;
