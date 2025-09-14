import { UseData } from "../api/AllproductsContext";
function TopFilterSection({ sortProduct, setSortProduct }) {
  const { products, categoryData } = UseData();

  return (
    <div className="container mx-auto max-w-[1140px] px-4 py-5">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <p className="mb-4 text-gray-400">
            {products.length} items |
            {categoryData?.slice(0, 1).map((item, i) => {
              return (
                <span className="pl-2" key={i}>
                  {typeof item === "string" ? item : item.name}
                </span>
              );
            })}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"></div>
        </div>

        <div className="w-full lg:w-60 shrink-0">
          <select
            id="sort"
            className="w-full border text-gray-500 border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={sortProduct}
            onChange={(e) => setSortProduct(e.target.value)}
          >
            <option value="defdefault">Default</option>
            <option value="top-rated">Top Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default TopFilterSection;
