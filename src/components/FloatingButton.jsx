import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";

const FloatingButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  const FloatingButton = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-10 right-10 z-99]">
      <button
        type="button"
        onClick={FloatingButton}
        className="
          opacity-100
          bg-theme-deep-orange p-4 rounded-full text-white 
          transition-all duration-300 hover:bg-theme-soft-orange hover:scale-110 
          flex items-center justify-center bg-green-500 shadow-inner
        "
      >
        <FaWhatsapp size={28} />
      </button>
    </div>
  );
};

export default FloatingButton;
