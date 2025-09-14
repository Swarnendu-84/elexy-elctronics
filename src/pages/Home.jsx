import React from "react";
import Hero from "../components/Hero";
import Category from "../components/Category";
import SmallBanners from "../components/Smallbanner";
import PopularProducts from "../components/PopularProducts";
import TopDeals from "../components/TopDeals";
import OfferBanner from "../components/OfferBanner";
import OfferBannerSec2 from "../components/OfferBannerSec2";
import NewArrivalSlider from "../components/NewArrivalSlider";
import TestimonialSlider from "../components/TestimonialSlider";
import FeaturesSection from "../components/FeaturesSection";

const Home = () => {
  return (
    <div className="space-y-10">
      <Hero />
      <Category />
      <SmallBanners />
      <PopularProducts />
      <TopDeals />
      <OfferBanner />
      <OfferBannerSec2 />
      <NewArrivalSlider />
      <TestimonialSlider />
      <FeaturesSection />
    </div>
  );
};

export default Home;
