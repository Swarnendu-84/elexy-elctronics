// LeftFilterSection.jsx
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
  filterOpen,
  setFilterOpen,
}) {
  const { categoryData, brandData } = UseData();

  // Reset handler
  const resetFilters = () => {
    setPriceRange([0, 1000]);
    setCategory("All");
    setBrand("All");
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="w-64 lg:w-1/5 hidden md:block">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <img src="/images/filter-icon.svg" alt="filter" />
          <h2 className="text-lg font-semibold">Filtered By</h2>
        </div>

        {/* Category */}
        <div className="mb-6">
          <h3 className="font-medium mb-2">Category</h3>
          <div className="flex flex-col gap-2 text-sm">
            {categoryData.map((cat, i) => {
              const catName = cat.name || cat;
              return (
                <label
                  key={i}
                  className="flex items-center gap-2 cursor-pointer"
                >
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
            <div className="absolute h-1 w-full rounded-lg bg-[#F02617]"></div>
            <div className="absolute h-1 rounded-lg bg-[#F02617] transition-all duration-200"></div>

            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange[0]}
              onChange={handleMinChange}
              className="absolute w-full appearance-none bg-transparent cursor-pointer"
            />
            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange[1]}
              onChange={handleMaxChange}
              className="absolute w-full appearance-none bg-transparent cursor-pointer"
            />
          </div>
          <h4 className="my-5">
            Price Range: ${priceRange[0]} - ${priceRange[1]}
          </h4>
        </div>

        {/* Reset Button */}
        <button
          className="w-full bg-[#F02617] text-white py-2 rounded-lg hover:bg-red-700 transition"
          onClick={resetFilters}
        >
          Reset Filter
        </button>
      </div>

      {/* Mobile Drawer (no overlay) */}
      <div
        className={`fixed top-0 left-0 h-full w-1/2 bg-white z-50 flex flex-col md:hidden shadow-lg
        transform transition-transform duration-300 ease-in-out
        ${filterOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Filtered By</h2>
          <button
            onClick={() => setFilterOpen(false)}
            className="text-gray-500 hover:text-black text-xl"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {/* Category */}
          <div className="mb-6">
            <h3 className="font-medium mb-2">Category</h3>
            <div className="flex flex-col gap-2 text-sm">
              {categoryData.map((cat, i) => {
                const catName = cat.name || cat;
                return (
                  <label
                    key={i}
                    className="flex items-center gap-2 cursor-pointer"
                  >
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
              <div className="absolute h-1 w-full rounded-lg bg-[#F02617]"></div>
              <div className="absolute h-1 rounded-lg bg-[#F02617] transition-all duration-200"></div>
              <input
                type="range"
                min="0"
                max="1000"
                value={priceRange[0]}
                onChange={handleMinChange}
                className="absolute w-full appearance-none bg-transparent cursor-pointer"
              />
              <input
                type="range"
                min="0"
                max="1000"
                value={priceRange[1]}
                onChange={handleMaxChange}
                className="absolute w-full appearance-none bg-transparent cursor-pointer"
              />
            </div>
            <h4 className="my-5">
              Price Range: ${priceRange[0]} - ${priceRange[1]}
            </h4>
          </div>
        </div>

        {/* Reset Button */}
        <div className="p-4 border-t">
          <button
            className="w-full bg-[#F02617] text-white py-3 rounded-lg hover:bg-red-700 transition"
            onClick={resetFilters}
          >
            Reset Filter
          </button>
        </div>
      </div>
    </>
  );
}
