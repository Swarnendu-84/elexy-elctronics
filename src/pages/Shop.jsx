// Shop.jsx
import React, { useState } from "react";
import Breadcrumb from "../components/Breadcrumb";
import TopFilterSection from "../components/TopFilterSection";
import FilterSidebar from "../components/LeftFilterSection";
import Allproducts from "../components/Allproducts";
import { UseData } from "../api/AllproductsContext";

function Shop() {
  const { products } = UseData();

  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortProduct, setSortProduct] = useState("default");
  const [filterOpen, setFilterOpen] = useState(false);

  // handlers
  const handleCategoryChange = (e) => setCategory(e.target.value);
  const handleBrandChange = (e) => setBrand(e.target.value);
  const handleMinChange = (e) => {
    const minRange = Number(e.target.value);
    if (minRange <= priceRange[1]) setPriceRange([minRange, priceRange[1]]);
  };
  const handleMaxChange = (e) => {
    const maxRange = Number(e.target.value);
    if (maxRange >= priceRange[0]) setPriceRange([priceRange[0], maxRange]);
  };

  // filtering logic
  const filterdProducts = products?.filter((data) => {
    const matchedCategory =
      category === "All" ||
      data.category?.some(
        (cat) => cat.name?.toLowerCase() === category.toLowerCase()
      );
    const matchedBrand =
      brand === "All" || data.brand?.toLowerCase() === brand.toLowerCase();
    const matchedPrice =
      Number(data.price) >= priceRange[0] &&
      Number(data.price) <= priceRange[1];
    return matchedCategory && matchedBrand && matchedPrice;
  });

  // sorting
  switch (sortProduct) {
    case "top-rated":
      filterdProducts.sort((a, b) => b.rating - a.rating);
      break;
    case "price-low":
      filterdProducts.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filterdProducts.sort((a, b) => b.price - a.price);
      break;
    default:
      filterdProducts.sort((a, b) => a.id - b.id);
  }

  return (
    <>
      <Breadcrumb message="Our All Products" />
      <TopFilterSection
        sortProduct={sortProduct}
        setSortProduct={setSortProduct}
      />
      <div className="max-w-[1140px] mx-auto px-4 py-3 relative">
        {/* Mobile filter button */}
        <div
          onClick={() => setFilterOpen(true)}
          className="flex items-center gap-2 mb-4 absolute -top-30 right-2 md:hidden hover:cursor-pointer"
        >
          <img src="/images/filter-icon.svg" alt="filter" />
          <h2 className="text-md font-normal">Filtered By</h2>
        </div>

        <div className="flex flex-col md:flex-row">
          <FilterSidebar
            category={category}
            setCategory={setCategory}
            brand={brand}
            setBrand={setBrand}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            handleCategoryChange={handleCategoryChange}
            handleBrandChange={handleBrandChange}
            handleMinChange={handleMinChange}
            handleMaxChange={handleMaxChange}
            filterOpen={filterOpen}
            setFilterOpen={setFilterOpen}
          />
          <Allproducts filterdProducts={filterdProducts} />
        </div>
      </div>
    </>
  );
}

export default Shop;
