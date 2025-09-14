import React from "react";
import ProductCard from "./ProductCard";
import { UseData } from "../api/AllproductsContext";

function TopDeals() {
  const { products } = UseData();

  // take only popular products, max 4
  const topDeals = products
    .filter((data) => data.type === "top deals")
    .slice(0, 3);

  // decide column count dynamically
  const gridCols =
    topDeals.length === 3
      ? "md:grid-cols-3"
      : topDeals.length === 4
      ? "md:grid-cols-4"
      : "md:grid-cols-2";

  return (
    <div className="max-w-[1140px] mx-auto px-4">
      <div className="flex flex-row justify-between items-center mb-8">
        <div className="heading">
          <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-left  uppercase">
            Top Deals
          </h2>
        </div>
        {/* <div className="counter">counter</div> */}
      </div>

      <div className={`grid grid-cols-1 ${gridCols} gap-6`}>
        {topDeals.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
}

export default TopDeals;
