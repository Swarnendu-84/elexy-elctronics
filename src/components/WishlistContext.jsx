import { createContext, useContext, useState, useEffect } from "react";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    const storedWishlist = localStorage.getItem("wishlist");
    return storedWishlist ? JSON.parse(storedWishlist) : [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (product, color) => {
    const exists = wishlist.find(
      (item) => item.id === product.id && item.color === color
    );
    if (exists) {
      setWishlist((prev) =>
        prev.filter((item) => !(item.id === product.id && item.color === color))
      );
    } else {
      setWishlist((prev) => [...prev, { ...product, color }]);
    }
  };
  const removeFromWishlist = (product, color) =>
    setWishlist((prev) =>
      prev.filter((item) => !(item.id === product.id && item.color === color))
    );

  const isInWishlist = (product, color) =>
    wishlist.some((item) => item.id === product.id && item.color === color);

  return (
    <WishlistContext.Provider
      value={{ wishlist, toggleWishlist, isInWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const UseWishlist = () => useContext(WishlistContext);
