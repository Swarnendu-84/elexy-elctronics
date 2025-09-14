import React from "react";
import { UseData } from "../api/AllproductsContext";
import { useLocation } from "react-router";
import ProductCard from "../components/ProductCard";

function SearchItems() {
  const { products } = UseData();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const query = params.get("query")?.toLocaleLowerCase();
  const filteredProducts = query
    ? products.filter((item) =>
        `${item.model}${item.brand}${item.name}${item.shortDesc}`
          .toLocaleLowerCase()
          .includes(query)
      )
    : [];
  const defaultQuery = params.get("query") || "";
  const capitalizeQuery =
    defaultQuery.charAt(0).toUpperCase() + defaultQuery.slice(1);

  return (
    <div className="max-w-[1140px] mx-auto px-4 py-6">
      <h2 className="text-xl font-bold mb-4">
        Search results for: "{capitalizeQuery}"
      </h2>
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-6`}>
        {filteredProducts.length > 0
          ? filteredProducts.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))
          : "Sorry No Products Match"}
      </div>
    </div>
  );
}

export default SearchItems;
