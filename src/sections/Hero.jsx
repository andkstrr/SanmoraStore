import React from "react";
import "/node_modules/slick-carousel/slick/slick.css";
import "/node_modules/slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import dslr from "../assets/dslr.jpg";
import earbuds from "../assets/earbuds.jpg";
import headset from "../assets/headset.jpg";

const SlickSlider = Slider.default || Slider;

const Hero = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseonhover: false,
    arrows: false,
  };

  return (
    <>
      <div
        id="hero"
        className="w-full flex justify-center items-center lg:h-175 h-150 "
      >
        <SlickSlider className="w-full" {...settings}>
          <div>
            <div
              className="w-full lg:px-20 px-5 lg:h-175 h-150 flex flex-col justify-center items-start gap-10 bg-cover bg-center"
              style={{ backgroundImage: `url(${dslr})` }}
            >
              <h1 className="text-theme-yellow border rounded-lg border-themeyellow px-6 py-2 text-xl">
                Get up to Discounts 80% Off
              </h1>

              <h1 className="text-white lg:text-[120px] text-[60px] uppercase font-bold lg:leading-30 leading-17.5">
                DSLR 360 <br />
                Camera
              </h1>

              <h1 className="text-white text-2xl">
                100% trusted{" "}
                <span className="text-themeyellow font-semibold">
                  Electronics Gadgets
                </span>
              </h1>

              <button className="bg-theme-yellow px-6 py-3 rounded-lg text-black font-semibold">
                ONLINE COLLECTIONS
              </button>
            </div>
          </div>
          <div>
            <div
              className="w-full lg:px-20 px-5 lg:h-175 h-150 flex flex-col justify-center items-start gap-10 bg-cover bg-center"
              style={{ backgroundImage: `url(${earbuds})` }}
            >
              <h1 className="text-theme-yellow border rounded-lg border-themeyellow px-6 py-2 text-xl">
                Get up to Discounts 80% Off
              </h1>

              <h1 className="text-white lg:text-[120px] text-[60px] uppercase font-bold lg:leading-30 leading-17.5">
                Wireless <br />
                Earbuds
              </h1>

              <h1 className="text-white text-2xl">
                100% trusted{" "}
                <span className="text-themeyellow font-semibold">
                  Electronics Gadgets
                </span>
              </h1>

              <button className="bg-theme-yellow px-6 py-3 rounded-lg text-black font-semibold">
                ONLINE COLLECTIONS
              </button>
            </div>
          </div>
          <div>
            <div
              className="w-full lg:px-20 px-5 lg:h-175 h-150 flex flex-col justify-center items-start gap-10 bg-cover bg-center"
              style={{ backgroundImage: `url(${headset})` }}
            >
              <h1 className="text-theme-yellow border rounded-lg border-themeyellow px-6 py-2 text-xl">
                Get up to Discounts 80% Off
              </h1>

              <h1 className="text-white lg:text-[120px] text-[60px] uppercase font-bold lg:leading-30 leading-17.5">
                Wireless <br />
                Headphone
              </h1>

              <h1 className="text-white text-2xl">
                100% trusted{" "}
                <span className="text-themeyellow font-semibold">
                  Electronics Gadgets
                </span>
              </h1>

              <button className="bg-theme-yellow px-6 py-3 rounded-lg text-black font-semibold">
                ONLINE COLLECTIONS
              </button>
            </div>
          </div>
        </SlickSlider>
      </div>
    </>
  );
};

export default Hero;
