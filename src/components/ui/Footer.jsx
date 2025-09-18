import React from 'react'
import FooterLogo from "../../assets/dai_logo.png";

const Footer = () => {
  return (
    <div className="bg-white text-gray-700 py-4 shadow-md font-poppins bottom-0 left-0 z-50 w-full">
      <div className="container mx-auto text-center">
        <p>
          <span className="font-poppins text-sm font-medium">Powered by :</span>
          <img
            src={FooterLogo}
            alt="Footer Logo"
            className="inline-block h-6 ml-2"
          />
        </p>
      </div>
    </div>
  );
}

export default Footer