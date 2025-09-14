import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();
export const CartProvider = ({ children }) => {
  const [cartItem, setCartItem] = useState(() => {
    try {
      const storedCartItems = localStorage.getItem("cartitems");
      return storedCartItems ? JSON.parse(storedCartItems) : [];
    } catch (error) {
      console.error("Failed to parse cart items:", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cartitems", JSON.stringify(cartItem));
  }, [cartItem]);
  const currency = "$";

  const shippingPrice = 20;
  //Total Price
  const totalPrice = cartItem.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalOldPrice = cartItem.reduce(
    (sum, item) => sum + item.oldPrice * item.quantity,
    0
  );
  //total discount
  const totalDiscount = totalOldPrice - totalPrice;
  // console.log(totalPrice, totalDiscount);

  //discount percent
  const discountPercent = (item) =>
    Math.trunc(((item.oldPrice - item.price) / item.oldPrice) * 100);

  const addToCart = (product, quantity, color) => {
    setCartItem((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.color === color
      );

      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.color === color
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prev, { ...product, quantity, color }];
      }
    });
  };
  const updateQuantity = (id, color, newQuantity) => {
    setCartItem((prev) =>
      prev.map((item) =>
        item.id === id && item.color === color
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const removeFromcart = (id, color) => {
    setCartItem((prev) =>
      prev.filter((item) => !(item.id === id && item.color === color))
    );
  };
  return (
    <CartContext.Provider
      value={{
        cartItem,
        setCartItem,
        addToCart,
        currency,
        updateQuantity,
        removeFromcart,
        shippingPrice,
        totalPrice,
        totalDiscount,
        discountPercent,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
export const UseCart = () => useContext(CartContext);
