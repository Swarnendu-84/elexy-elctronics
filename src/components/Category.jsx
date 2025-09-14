import React from "react";
import { UseData } from "../api/AllproductsContext";
import { useNavigate } from "react-router";

const Category = () => {
  const { categoryData } = UseData();
  const navigate = useNavigate();

  const categories = categoryData.filter((item) => item.name !== "All");

  const handleCategoryClick = (categoryName) => {
    navigate(`/category/${categoryName}`); // redirect to category page
  };

  return (
    <div className="max-w-[1140px] mx-auto px-4 py-12">
      <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-center mb-8 uppercase">
        Choose Our Category
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {categories.map((item, index) => (
          <div
            className="flex flex-col items-center space-y-4 cursor-pointer uppercase"
            key={index}
            onClick={() => handleCategoryClick(item.name)}
          >
            <div
              className={`w-[100px] h-[100px] md:w-[200px] md:h-[200px]   p-5 rounded-full overflow-hidden flex items-center justify-center ${item.categoryBg}`}
            >
              <img
                src={item.categoryIcon}
                className="w-full h-full object-cover"
                alt={item.name}
              />
            </div>
            <h3 className="text-lg font-semibold">{item.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Category;
