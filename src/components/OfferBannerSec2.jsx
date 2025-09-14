import React from "react";

function OfferBannerSec2() {
  return (
    <div className="max-w-[1140px] mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Left Banner (Full Height) */}
      <div
        className="w-full h-[256px] md:h-[528px] rounded-[20px] bg-cover bg-center flex flex-col justify-center p-8 text-white"
        style={{ backgroundImage: `url('/images/banner1.jpg')` }}
      >
        <h3 className="text-xl mb-2">Immerse in Pure Sound</h3>
        <h2 className="text-3xl font-bold">Premium Wireless Earbuds</h2>
      </div>

      {/* Right Column (two stacked banners) */}
      <div className="flex flex-col gap-4 w-full">
        {/* Top Right Banner */}
        <div
          className="w-full h-[256px] rounded-[20px] bg-cover bg-center flex flex-col justify-center p-8 text-white"
          style={{ backgroundImage: `url('/images/banner2.jpg')` }}
        >
          <h3 className="text-xl mb-2">Stay Charged.</h3>
          <h2 className="text-2xl font-bold">Stay Connected.</h2>
        </div>

        {/* Bottom Right Banner */}
        <div
          className="w-full h-[256px] rounded-[20px] bg-cover bg-center flex flex-col justify-center p-8 text-white"
          style={{ backgroundImage: `url('/images/banner3.jpg')` }}
        >
          <h3 className="text-xl mb-2">Limited Time Deal</h3>
          <h2 className="text-2xl font-bold">Immersive Audio Awaits</h2>
        </div>
      </div>
    </div>
  );
}

export default OfferBannerSec2;
