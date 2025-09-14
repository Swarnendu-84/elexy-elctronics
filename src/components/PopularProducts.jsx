import React from "react";
import ProductCard from "./ProductCard";
import { UseData } from "../api/AllproductsContext";
import { useNavigate } from "react-router";
function PopularProducts() {
  const { products } = UseData();
  const navigate = useNavigate();
  // take only popular products, max 4
  const popularProducts = products
    .filter((data) => data.type === "popular")
    .slice(0, 3);

  // decide column count dynamically
  const gridCols =
    popularProducts.length === 3
      ? "md:grid-cols-3"
      : popularProducts.length === 4
      ? "md:grid-cols-4"
      : "md:grid-cols-2";

  return (
    <div className="max-w-[1140px] mx-auto px-4">
      <div className="flex flex-row justify-between items-center mb-8">
        <div className="heading">
          <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-left  uppercase">
            Our Popular Products
          </h2>
        </div>

        <div className="button">
          <button
            onClick={() => navigate("/shop")}
            className="rounded-[10px] uppercase py-4 px-6 border border-black text-black font-semibold  hover:text-white transition hover:bg-black"
          >
            View More
          </button>
        </div>
      </div>

      <div className={`grid grid-cols-1 ${gridCols} gap-6`}>
        {popularProducts.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
}

export default PopularProducts;
