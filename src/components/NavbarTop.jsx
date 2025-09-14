import React from "react";

const NavbarTop = () => {
  const location = false;
  return (
    <div className="bg-black text-white py-2 px-6">
      <div className="max-w-[1140px] mx-auto flex items-center justify-between">
        {/* Left Text */}
        <span className="text-sm">Free Delivery on orders over $150</span>

        {/* Right Links */}
        <div className="flex md:space-x-6 text-sm">
          <a
            href="#"
            className="md:flex items-center gap-1 hover:text-gray-400 hidden"
          >
            <img src="/images/tracking.png" alt="" className="max-w-5" /> Track
            Order
          </a>
          <a href="#" className="flex  items-center gap-1 hover:text-gray-400">
            <img src="/images//location.png" alt="" className="max-w-5" />
            {location ? <span>{}</span> : <span>Pick Location</span>}
          </a>
          <a
            href="#"
            className="md:flex items-center gap-1 hover:text-gray-400 hidden"
          >
            <img src="/images/telephone.png" alt="" className="max-w-5" />{" "}
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default NavbarTop;
