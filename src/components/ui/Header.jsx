import React from "react";
import logo from "../../assets/logo.png";

const Header = () => {
  return (
    <header className="relative mx-auto w-full">
      <nav className="top-0 left-0 z-50 flex justify-between bg-white text-gray-700 w-full shadow-sm font-poppins">
        <div className="px-5 xl:px-12 py-2 flex w-full items-center">
          <div className="container mx-auto">
            <a href="/">
              <img src={logo} alt="Logo" className="h-14" />
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
