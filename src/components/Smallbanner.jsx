import React from "react";

const banners = [
  {
    heading: "New Arrival",
    text: "Track your health  Stay connected",
    img: "/images/banner1.jpg",
  },
  {
    heading: "Get Up to 20% Off",
    text: "Grab Yours Before the Beat Drops!",
    img: "/images/banner2.jpg",
  },
  {
    heading: "HURRY UP!",
    text: "Grab Yours Before the Beat Drops!",
    img: "/images/banner3.jpg",
  },
];

const SmallBanners = () => {
  return (
    <div className="max-w-[1140px] mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      {banners.map((banner, i) => (
        <div
          key={i}
          className="h-[200px] rounded-xl bg-cover bg-center flex flex-col justify-center items-start text-white p-6"
          style={{ backgroundImage: `url(${banner.img})` }}
        >
          <h3 className="text-xl font-bold mb-2">{banner.heading}</h3>
          <p className="mb-4">{banner.text}</p>
          <a
            href="#"
            className="font-normal text-white uppercase    rounded-md hover:text-gray-200 transition"
          >
            Buy Now
          </a>
        </div>
      ))}
    </div>
  );
};

export default SmallBanners;
