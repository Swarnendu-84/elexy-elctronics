import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

function TestimonialSlider() {
  const testimonials = [
    {
      customerName: "James L",
      CustomerImg: "/images/customer1.jpg",
      CustomerLocation: "London, UK",
      CustomerSay:
        "I’m extremely pleased with the quality of the headphones I purchased. The sound is crystal clear, the build feels premium, and delivery was much quicker than I anticipated!",
    },
    {
      customerName: "Sophia K",
      CustomerImg: "/images/customer2.jpg",
      CustomerLocation: "Berlin, Germany",
      CustomerSay:
        "The earbuds are outstanding! Great bass and comfort. I use them daily during workouts and travel. Highly recommended!",
    },
    {
      customerName: "Michael R",
      CustomerImg: "/images/customer3.jpg",
      CustomerLocation: "Toronto, Canada",
      CustomerSay:
        "Absolutely love my smartwatch. The design is sleek, battery lasts long, and syncing with my phone was seamless.",
    },
    {
      customerName: "Emma W",
      CustomerImg: "/images/customer4.jpg",
      CustomerLocation: "Sydney, Australia",
      CustomerSay:
        "Fantastic shopping experience. Customer support was very helpful, and the delivery came earlier than promised!",
    },
  ];

  return (
    <div className="w-full py-12">
      <h2 className="uppercase text-2xl sm:text-3xl md:text-4xl lg:text-[36px] font-bold text-center mb-8">
        What Our Customer Says
      </h2>

      {/* Background container stays fixed */}
      <div className="bg-[#EDE5E5] testtimonial-sec  relative rounded-[20px] py-10 px-8 md:py-20 md:px-30 shadow-md max-w-[945px] mx-auto">
        {/* Quote SVG (fixed) */}
        <img
          src="/images/testimonials-quotes-img 1.svg"
          alt=""
          className="w-[50px] md:w-[80px] inline-block mt-0 md:-mt-8"
        />

        {/* Swiper (only content slides) */}
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={true}
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col md:flex-row gap-6">
                {/* Avatar */}
                <div className="flex-shrink-0 flex flex-col items-center md:items-start">
                  <img
                    src={testimonial.CustomerImg}
                    alt={testimonial.customerName}
                    className="w-24 h-24 rounded-full object-cover border-2 border-black"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col justify-between">
                  <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                    {testimonial.CustomerSay}
                  </p>
                  <div className="text-right">
                    <h4 className="font-bold text-gray-900">
                      — {testimonial.customerName},{" "}
                      {testimonial.CustomerLocation}
                    </h4>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default TestimonialSlider;
