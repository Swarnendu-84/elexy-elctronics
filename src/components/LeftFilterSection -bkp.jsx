import { UseData } from "../api/AllproductsContext";

export default function FilterSidebar({
  category,
  brand,
  handleCategoryChange,
  handleBrandChange,
  priceRange,
  setPriceRange,
  handleMinChange,
  handleMaxChange,
  setCategory,
  setBrand,
}) {
  const { categoryData, brandData } = UseData();

  return (
    <div className="w-64 lg:w-1/5">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <img src="/images/filter-icon.svg" />
        <h2 className="text-lg font-semibold">Filtered By</h2>
      </div>

      {/* Category */}
      <div className="mb-6">
        <h3 className="font-medium mb-2">Category</h3>
        <div className="flex flex-col gap-2 text-sm">
          {categoryData.map((cat, i) => {
            const catName = cat.name || cat;
            return (
              <label key={i} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  value={catName}
                  checked={category === catName}
                  onChange={handleCategoryChange}
                  className="accent-[#F02617] w-4 h-4"
                />
                {catName}
              </label>
            );
          })}
        </div>
      </div>

      {/* Brand */}
      <div className="mb-6">
        <h3 className="font-medium mb-2">Brand</h3>
        <div className="flex flex-col gap-2 text-sm">
          {brandData.map((item, i) => (
            <label
              key={i}
              className="flex items-center gap-2 cursor-pointer capitalize"
            >
              <input
                type="checkbox"
                name="brand"
                value={item}
                checked={brand === item}
                onChange={handleBrandChange}
                className="accent-[#F02617] w-4 h-4"
              />
              {item}
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="w-full max-w-sm mb-5">
        <h3 className="font-medium mb-2">Price</h3>

        <div className="relative h-6 flex items-center">
          {/* Base gray track */}
          <div className="absolute h-1 w-full rounded-lg bg-[#F02617]"></div>

          {/* Active red track between min & max */}
          <div className="absolute h-1 rounded-lg bg-[#F02617] transition-all duration-200"></div>

          {/* Min Thumb */}
          <input
            type="range"
            min="0"
            max="1000"
            value={priceRange[0]}
            onChange={handleMinChange}
            className="absolute w-full appearance-none bg-transparent cursor-pointer"
            style={{ WebkitAppearance: "none", MozAppearance: "none" }}
          />

          {/* Max Thumb */}
          <input
            type="range"
            min="0"
            max="1000"
            value={priceRange[1]}
            onChange={handleMaxChange}
            className="absolute w-full appearance-none bg-transparent cursor-pointer"
            style={{ WebkitAppearance: "none", MozAppearance: "none" }}
          />
        </div>

        {/* Custom Thumb Styles */}
        <style>
          {`
            input[type=range]::-webkit-slider-thumb {
              -webkit-appearance: none;
              appearance: none;
              width: 21px;
              height: 21px;
              background: #F02617;
              cursor: pointer;
              border-radius: 4px;
              position: relative;
              z-index: 10;
            }

            input[type=range]::-moz-range-thumb {
              width: 21px;
              height: 21px;
              background: #F02617;
              cursor: pointer;
              border-radius: 4px;
              position: relative;
              z-index: 10;
            }
          `}
        </style>

        <h4 className="my-5">
          Price Range: ${priceRange[0]} - ${priceRange[1]}
        </h4>
      </div>

      {/* Reset Button */}
      <button
        className="w-full bg-[#F02617] text-white py-2 rounded-lg hover:bg-red-700 transition"
        onClick={() => {
          setPriceRange([0, 1000]);
          setCategory("All");
          setBrand("All");
        }}
      >
        Reset Filter
      </button>
    </div>
  );
}
