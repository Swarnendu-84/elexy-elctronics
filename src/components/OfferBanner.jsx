function OfferBanner() {
  return (
    <div
      className="w-full h-[300px] md:h-[503px] bg-cover bg-center flex items-center"
      style={{ backgroundImage: `url('/images/smartwatch-banner.png')` }}
    >
      <div className="max-w-[1140px] mx-auto px-4 w-full ">
        <div className="text-left space-y-6">
          <h3 className="text-xl md:text-7xl font-semibold text-white">
            Flat 35% OFF
          </h3>
          <h2 className="text-3xl md:text-5xl font-bold  text-red-600 leading-tight">
            Premium Smartwatches
          </h2>
          <button className="rounded-[10px] uppercase py-4 px-6 border border-white text-white font-semibold hover:bg-white hover:text-black transition">
            View More
          </button>
        </div>
      </div>
    </div>
  );
}

export default OfferBanner;
