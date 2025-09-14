import React from "react";

import ProductCard from "./ProductCard";

function Allproducts({ filterdProducts }) {
  return (
    <div className="w-full lg:w-4/5 pl-4">
      <div className={`grid grid-cols-2 md:grid-cols-3 gap-6`}>
        {filterdProducts.length === 0 ? (
          <p>Sorry No Products Match.</p>
        ) : (
          filterdProducts.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))
        )}
      </div>
    </div>
  );
}

export default Allproducts;
