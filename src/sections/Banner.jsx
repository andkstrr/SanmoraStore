import React from "react";
import banner from "../assets/deal-bg.jpg";

const Banner = () => {
  return (
    <>
      <div
        id="banner"
        className="w-full h-75 bg-cover bg-center flex flex-col justify-center items-center gap-5"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <h2 className="lg:text-2xl text-lg text-theme-yellow text-center font-semibold">
          Every day shopping
        </h2>
        <h2 className="lg:text-5xl text-4xl text-white text-center font-bold mb-6">Deal of the Day</h2>
        <button className="bg-theme-yellow lg:px-6 px-4 lg:py-3 py-2 rounded-lg text-black font-semibold">
          SHOP NOW
        </button>
      </div>
    </>
  );
};

export default Banner;
