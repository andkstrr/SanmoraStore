import React from "react";
import { Link } from "react-scroll";
import googlePlay from "../assets/google.jpg";
import appStore from "../assets/apple.jpg";
import visa from "../assets/pay-1.jpg";
import mastercard from "../assets/pay-2.jpg";
import paypal from "../assets/pay-3.jpg";
import discover from "../assets/pay-4.jpg";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-100 flex flex-col">
      <div
        id="footer"
        className="w-full lg:px-20 px-5 py-20 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-10 items-start"
      >
        {/* Kolom 1: Brand & App Download */}
        <div className="flex flex-col gap-10 lg:col-span-2">
          <div className="flex flex-col justify-center items-start gap-4">
            <h1 className="text-4xl font-bold text-themepurple italic underline">
              Sanmora Store
            </h1>
            <p className="text-gray-500 leading-relaxed text-sm text-justify max-w-sm">
              Sanmora Store is your one-stop shop for the latest and greatest in
              electronics gadgets. From cutting-edge smartphones to immersive
              audio devices, we offer a wide range of high-quality products to
              meet your tech needs.
            </p>
          </div>
          <div className="flex flex-col justify-center items-start gap-4">
            <h3 className="text-black text-xl font-semibold capitalize">
              Download Our App
            </h3>
            <div className="flex justify-center items-center gap-4">
              <img
                src={googlePlay}
                alt="Google Play Store"
                className="lg:h-12 md:h-9 h-9 cursor-pointer object-contain hover:scale-105 transition-transform"
              />
              <img
                src={appStore}
                alt="Apple App Store"
                className="lg:h-12 md:h-9 h-9 cursor-pointer object-contain hover:scale-105 transition-transform"
              />
            </div>
          </div>
        </div>

        {/* Kolom 2: Useful Links */}
        <div>
          <h1 className="text-lg font-semibold mb-6">Useful Links</h1>
          <ul className="flex flex-col gap-3">
            {["Home", "About", "Services", "Blogs", "Contact"].map((item) => (
              <li key={item}>
                <Link
                  to={item.toLowerCase()}
                  smooth={true}
                  className="text-gray-500 text-sm cursor-pointer hover:text-themepurple transition"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 3: Information */}
        <div>
          <h1 className="text-lg font-semibold mb-6">Information</h1>
          <ul className="flex flex-col gap-3">
            {[
              "Return Policy",
              "Privacy Policy",
              "Refund Policy",
              "Agreement",
              "Our Brand",
            ].map((item) => (
              <li
                key={item}
                className="text-gray-500 text-sm cursor-pointer hover:text-themepurple transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 4: Contact Info */}
        <div>
          <h1 className="text-lg font-semibold mb-6">Contact Info</h1>
          <ul className="flex flex-col gap-4 text-gray-500 text-sm">
            <li>
              <span className="text-themepurple font-medium">Phone:</span> +1
              234 567 890
            </li>
            <li>
              <span className="text-themepurple font-medium">Email:</span>{" "}
              info@domain.com
            </li>
            <li className="leading-relaxed">
              401 Broadway, 24th floor, orchard view, London, UK
            </li>
          </ul>
        </div>
      </div>

      {/* --- Garis Pembatas --- */}
      <hr className="mx-5 lg:mx-20 border-t border-gray-300" />

      {/* --- Bagian Newsletter & Payment (Bawah) --- */}
      <div className="w-full lg:px-20 px-5 py-12 flex flex-col lg:flex-row justify-between items-center gap-10">
        <div className="flex justify-center items-center gap-4">
          {[visa, mastercard, paypal, discover].map((img, index) => (
            <div
              key={index}
              className="bg-white p-2 rounded-lg shadow-sm flex items-center justify-center"
            >
              <img
                src={img}
                alt="payment"
                className="h-8 w-12 object-contain"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4 w-full max-w-md">
          <h3 className="text-xl font-semibold text-black">Subscribe Newsletter</h3>
          <div className="flex w-full">
            <input
              type="email"
              placeholder="Enter Your Email"
              className="w-full px-5 py-3 rounded-l-lg bg-white outline-none text-gray-700 shadow-sm"
            />
            <button className="bg-theme-purple text-white px-6 py-3 rounded-r-lg font-bold hover:bg-theme-yellow hover:text-black transition-all shadow-sm">
              SUBMIT
            </button>
          </div>
        </div>

        <div className="text-gray-500 text-sm font-medium">
          <p>© { new Date().getFullYear() } Powered by andkstrr</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
