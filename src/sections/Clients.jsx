import React from "react";
import client1 from "../assets/client1.png";
import client2 from "../assets/client2.png";
import client3 from "../assets/client3.png";
import client4 from "../assets/client4.png";
import client5 from "../assets/client5.png";
import client6 from "../assets/client6.png";

const Client = () => {
  return (
    <>
      <div
        id="client"
        className="w-full bg-theme-purple lg:px-20 px-10 py-3 grid lg:grid-cols-6 md:grid-cols-3 grid-cols-2 justify-items-center items-center"
      >
        <img src={client1} className="w-auto lg:h-7 h-6 my-4" />
        <img src={client2} className="w-auto lg:h-7 h-6 my-4" />
        <img src={client3} className="w-auto lg:h-7 h-6 my-4" />
        <img src={client4} className="w-auto lg:h-7 h-6 my-4" />
        <img src={client5} className="w-auto lg:h-7 h-6 my-4" />
        <img src={client6} className="w-auto lg:h-7 h-6 my-4" />
      </div>
    </>
  );
};

export default Client;
