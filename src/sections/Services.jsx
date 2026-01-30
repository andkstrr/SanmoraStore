import React from "react";
import shipping from "../assets/shipping.png";
import payment from "../assets/payment.png";
import refund from "../assets/refund.png";
import gift from "../assets/gift.png";

const Services = () => {
  return (
    <>
      <div className="w-full lg:px-20 px-5 py-20 grid lg:grid-cols-4 md:grid-cols-2 grid-cols-2 justify-center items-start gap-10">
        <div className="flex flex-col justify-center items-center gap-2">
          <img src={shipping} alt="Free Shipping" className="w-16 h-16 mb-4" />
          <h1 className="text-xl text-center font-semibold">Free Shipping</h1>
          <p className="text-center text-gray-500">
            Enjoy free shipping on orders
          </p>
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <img src={payment} alt="Free Shipping" className="w-16 h-16 mb-4" />
          <h1 className="text-xl text-center font-semibold">Secure Payment</h1>
          <p className="text-center text-gray-500">
            We offer secure payment options
          </p>
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <img src={refund} alt="Free Shipping" className="w-16 h-16 mb-4" />
          <h1 className="text-xl text-center font-semibold">Return/Refund</h1>
          <p className="text-center text-gray-500">
            30-day return and refund policy
          </p>
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <img src={gift} alt="Free Shipping" className="w-16 h-16 mb-4" />
          <h1 className="text-xl text-center font-semibold">Best Gift Voucher</h1>
          <p className="text-center text-gray-500">
            Give the best gift vouchers
          </p>
        </div>
      </div>
    </>
  );
};

export default Services;
