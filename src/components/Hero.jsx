import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { useNavigate } from "react-router";
function Hero() {
  const navigate = useNavigate();
  const heroSlider = [
    {
      sliderBg: "./images/banner-img1.jpg",
      slidertext1: "Feel the Beat, Love the Price!",
      slidertext2: "Premium Earbud",
      slidertext3: " Up to 40% OFF",
      slidertext4: "Crystal Clear Sound. Immersive Bass. Unbeatable Value.",
    },
    {
      sliderBg: "./images/banner-img2.jpg",
      slidertext1: "Turn Up the Volume, Not the Price!",
      slidertext2: "High-Quality Headphones",
      slidertext3: " Up to 20% Today",
      slidertext4: "Rich Sound. Deep Bass. Total Comfort.",
    },
    {
      sliderBg: "./images/banner-img3.jpg",
      slidertext1: "Time Meets Technology",
      slidertext2: "Premium Smartwatches",
      slidertext3: "Up to 25% OFF",
      slidertext4: "Stylish Design. Smart Features. Unmatched Performance.",
    },
  ];
  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={30}
      slidesPerView={1}
      autoplay={{
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      loop={true}
    >
      {heroSlider.map((slide, index) => {
        return (
          <SwiperSlide>
            <div
              key={index}
              className="w-full md:h-screen bg-cover bg-center flex items-center hero-bg"
              style={{ backgroundImage: `url(${slide.sliderBg})` }}
            >
              <div className="max-w-[1140px] mx-auto w-full px-4">
                <div className="w-full md:w-[750px] space-y-7 text-white">
                  <h4>{slide.slidertext1}</h4>
                  <h3 className=" font-bold">{slide.slidertext2}</h3>
                  <h2 className=" font-extrabold">{slide.slidertext3}</h2>
                  <p className="md:text-lg">{slide.slidertext4}</p>

                  <div className="flex gap-4 ">
                    {/* Primary Button */}
                    <button
                      onClick={() => navigate("/shop")}
                      className="rounded-[10px] border uppercase py-4 px-6 bg-white text-black font-semibold hover:border hover:bg-transparent hover: border-white hover:text-white transition"
                    >
                      Order Now
                    </button>

                    {/* Secondary Button */}
                    <button
                      onClick={() => navigate("/shop")}
                      className="rounded-[10px] uppercase py-4 px-6 border border-white text-white font-semibold hover:bg-white hover:text-black transition"
                    >
                      View More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}

export default Hero;
