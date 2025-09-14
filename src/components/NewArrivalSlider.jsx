import React from "react";
import ProductCard from "./ProductCard";
import { UseData } from "../api/AllproductsContext";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

function NewArrivalSlider() {
  const { products } = UseData();

  // take only new arrival products, max 8
  const newArrival = products
    .filter((data) => data.type === "new arrival")
    .slice(0, 8);

  return (
    <div className="max-w-[1140px] mx-auto px-4">
      <div className="flex flex-row justify-between items-center mb-8">
        <div className="heading">
          <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-left uppercase">
            New Arrival
          </h2>
        </div>
      </div>
      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        loop={true}
        breakpoints={{
          0: {
            slidesPerView: 2,
          },
          640: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 4,
          },
        }}
      >
        {newArrival.map((product, index) => (
          <SwiperSlide key={index}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default NewArrivalSlider;
