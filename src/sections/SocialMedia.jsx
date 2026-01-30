import React from "react";
import insta1 from "../assets/insta-1.jpg";
import insta2 from "../assets/insta-2.jpg";
import insta3 from "../assets/insta-3.jpg";
import insta4 from "../assets/insta-4.jpg";
import insta5 from "../assets/insta-5.jpg";
import insta6 from "../assets/insta-6.jpg";

const SocialMedia = () => {
  return (
    <>
      <div className="w-full lg:px-20 px-5 py-20 bg-white flex flex-col justify-center items-center">
        <p className="lg:text-xl text-md text-center text-theme-purple font-semibold mb-3">
          Our Instagram Shop
        </p>
        <h2 className="lg:text-[42px] text-[32px] text-center font-semibold mb-8">
          Follow On Instagram
        </h2>

        <div
          data-aos="zoom-in"
          data-aos-delay="300"
          className="w-full grid lg:grid-cols-6 md:grid-cols-3 grid-cols-2 justify-center items-center gap-6 mt-8"
        >
          <img src={insta1} alt="" className="rounded-lg" />
          <img src={insta2} alt="" className="rounded-lg" />
          <img src={insta3} alt="" className="rounded-lg" />
          <img src={insta4} alt="" className="rounded-lg" />
          <img src={insta5} alt="" className="rounded-lg" />
          <img src={insta6} alt="" className="rounded-lg" />
        </div>
      </div>
    </>
  );
};

export default SocialMedia;
