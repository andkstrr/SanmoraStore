import React from "react";
import "/node_modules/slick-carousel/slick/slick.css";
import "/node_modules/slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { reviewData } from "../data/data";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const SlickSlider = Slider.default || Slider;

const Testimonials = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: false,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <div
        id="testimonials"
        className="w-full lg:px-20 px-5 py-20 bg-gray-100 flex flex-col justify-center items-center gap-10"
      >
        <div className="w-full max-w-4xl">
          <p className="lg:text-xl text-md text-center text-theme-purple font-semibold mb-3">
            1500+ Satisfied Customers
          </p>
          <h2 className="lg:text-[42px] text-[32px] text-center font-semibold mb-8">
            What Our Customers Say
          </h2>
        </div>

        <SlickSlider className="w-full max-w-6xl p-10" {...settings}>
          {reviewData.map((item) => (
            <div>
              <div
                key={item.id}
                className="flex flex-col justify-center items-center px-12 gap-4"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div className="flex items-center">
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                </div>
                <p className="text-center text-gray-500 leading-relaxed line-clamp-2 mb-3">"{item.para}"</p>
                <div className="flex justify-center items-center gap-4">
                  <FaQuoteLeft className="text-theme-purple size-14" />
                  <div className="flex flex-col justify-center items-start">
                    <h1 className="text-lg font-semibold capitalize">{item.name}</h1>
                    <p className="text-sm text-gray-500 capitalize">{item.post}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </SlickSlider>
      </div>
    </>
  );
};

export default Testimonials;
