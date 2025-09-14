import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";

// eslint-disable-next-line react-refresh/only-export-components
export const ProductContext = createContext(null);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  const fetchAllProducts = async () => {
    try {
      const res = await axios.get("/products.json"); // keep it at public folder
      // console.log(res.data.products);
      setProducts(res.data.products);
    } catch (error) {
      console.error("Error fetching products:", error.message);
    }
  };

  // fetch once on mount
  useEffect(() => {
    fetchAllProducts();
  }, []);
  const getUniqeProData = (products, property) => {
    let values = products.flatMap((curElm) => {
      if (property === "category" && Array.isArray(curElm[property])) {
        return curElm[property].map((cat) => cat); // keep full category objects
      } else {
        return curElm[property]; // brand, model, etc.
      }
    });

    if (property === "category") {
      // remove duplicate categories by name
      values = values.filter(
        (cat, index, selfArr) =>
          index ===
          selfArr.findIndex(
            (c) => c.name?.toLowerCase() === cat.name?.toLowerCase()
          )
      );

      values = [{ name: "All" }, ...values];
    } else {
      values = ["All", ...new Set(values)];
    }

    return values;
  };
  const categoryData = getUniqeProData(products, "category");
  const brandData = getUniqeProData(products, "brand");

  return (
    <ProductContext.Provider
      value={{
        products,
        setProducts,
        fetchAllProducts,
        categoryData,
        brandData,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
export const UseData = () => useContext(ProductContext);
