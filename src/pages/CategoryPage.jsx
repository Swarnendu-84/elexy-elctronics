import React from "react";
import { useParams } from "react-router";
import { UseData } from "../api/AllproductsContext";
import ProductCard from "../components/ProductCard";
import Breadcrumb from "../components/Breadcrumb";

const CategoryPage = () => {
  const { categoryName } = useParams();
  const { products } = UseData();

  // filter products that include this category
  const filteredProducts = products.filter((product) =>
    product.category.some(
      (cat) => cat.name.toLowerCase() === categoryName.toLowerCase()
    )
  );

  return (
    <>
      <Breadcrumb />
      <div className="max-w-[1140px] mx-auto px-4 py-12">
        <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-center mb-8 uppercase">
          {categoryName}
        </h2>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No products found.</p>
        )}
      </div>
    </>
  );
};

export default CategoryPage;
