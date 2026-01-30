import React from "react";
import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";

const Types = () => {
  return (
    <>
      <div className="w-full lg:px-20 px-5 pt-20 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 justify-center items-start gap-10">
        <div
          className="flex flex-col justify-center items-end gap-6 bg-cover bg-center p-10 rounded-lg"
          style={{ backgroundImage: `url(${banner1})` }}
        >
          <h1 className="text-theme-yellow border rounded-lg border-themeyellow px-6 py-2 text-lg">
            60% Off
          </h1>

          <h1 className="text-4xl text-end text-white font-semibold">
            Wireless <br /> Devices
          </h1>

          <button className="bg-theme-yellow px-6 py-3 rounded-lg text-black font-semibold">
            SHOP NOW
          </button>
        </div>
        <div
          className="flex flex-col justify-center items-end gap-6 bg-cover bg-center p-10 rounded-lg"
          style={{ backgroundImage: `url(${banner2})` }}
        >
          <h1 className="text-theme-yellow border rounded-lg border-themeyellow px-6 py-2 text-lg">
            60% Off
          </h1>

          <h1 className="text-4xl text-end text-white font-semibold">
            Smart <br /> Watches
          </h1>

          <button className="bg-theme-yellow px-6 py-3 rounded-lg text-black font-semibold">
            SHOP NOW
          </button>
        </div>
        <div
          className="flex flex-col justify-center items-end gap-6 bg-cover bg-center p-10 rounded-lg"
          style={{ backgroundImage: `url(${banner3})` }}
        >
          <h1 className="text-theme-yellow border rounded-lg border-themeyellow px-6 py-2 text-lg">
            60% Off
          </h1>

          <h1 className="text-4xl text-end text-white font-semibold">
            Wireless <br /> Earbuds
          </h1>

          <button className="bg-theme-yellow px-6 py-3 rounded-lg text-black font-semibold">
            SHOP NOW
          </button>
        </div>
      </div>
    </>
  );
};

export default Types;
