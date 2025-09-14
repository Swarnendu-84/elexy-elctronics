import React, { useEffect, useState } from "react";
import { UseCart } from "./CartContextProvider";
import { useNavigate } from "react-router";
import { useDispatchDate } from "./DispatchDate";
import RelatedProducts from "./RelatedProducts";

function SingleProduct({ item, currency }) {
  const dispatchDate = useDispatchDate(2);
  const [colorName, setColorName] = useState();
  const [quantity, setQuantity] = useState(1);
  const { addToCart, cartItem, updateQuantity } = UseCart();
  const navigate = useNavigate();
  useEffect(() => {
    if (colorName) {
      const existing = cartItem.find(
        (cart) => cart.id === item.id && cart.color === item.color
      );
      if (existing) {
        setQuantity(existing.quantity);
      } else {
        setQuantity(1);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const discountPercent = Math.trunc(
    ((item?.oldPrice - item?.price) / item?.oldPrice) * 100
  );
  const decreaseQuantityHandler = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : prev));
  };

  const increaseQuantityHandler = () => {
    setQuantity((prev) => prev + 1);
  };
  const handleAddToCart = () => {
    if (!colorName) {
      alert("Please choose any color");
      return;
    }
    const existing = cartItem.find(
      (cart) => cart.id === item.id && cart.color === colorName
    );
    if (existing) {
      updateQuantity(item.id, colorName, quantity);
    } else {
      addToCart(item, quantity, colorName);
    }

    navigate("/cart");
  };
  return (
    <>
      <div className=""></div>
      <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left: Product Image */}
        <div className="flex justify-center items-center">
          <img
            src={item.image}
            alt="Product"
            className="w-full max-w-md object-contain rounded-xl border p-4 border-gray-200"
          />
        </div>

        {/* Right: Product Info */}
        <div className="flex flex-col space-y-2">
          {/* Brand */}
          <h4 className="text-[17px] text-[#978080] font-medium">
            {item.brand}
          </h4>

          {/* Model Name */}
          <h1 className="text-[32px] font-bold text-black">{item.model}</h1>
          <p className="text-[17px] text-[#aeaeae] font-medium">
            {item.shortDesc}
          </p>

          {/* ✅ Pricing Section */}
          <div className="flex items-baseline gap-3 mt-1">
            {/* New Price */}
            <span className="text-2xl font-bold text-black">
              {currency}
              {item.price}
            </span>

            {/* Old Price */}
            <span className="text-xl text-gray-500 line-through">
              {item.oldPrice}
            </span>

            {/* Discount */}
            <span className="text-xl text-red-600 font-semibold uppercase">
              {discountPercent}% Off
            </span>
          </div>
          <p className="text-sm text-gray-400">Inclusive of all taxes</p>
          {/* Color Options */}
          <div>
            <h3 className="font-semibold mb-2">
              Available Colors:<span>{colorName}</span>
            </h3>
            <div className="flex gap-3 mb-5">
              {item.colors.map((color, index) => (
                <span
                  onClick={() => setColorName(color.name)}
                  key={index}
                  className="w-6 h-6 rounded-full border border-gray-400 cursor-pointer"
                  style={{ backgroundColor: color.code }}
                  title={color.name}
                ></span>
              ))}
            </div>
          </div>

          {/* Add to Cart Button andquantity changer */}
          <div className="flex space-x-3 items-center">
            {/* Quantity Selector */}
            <div className="flex items-center border rounded-xl w-45 justify-center">
              <button
                className="px-4 py-2 text-lg font-bold hover:cursor-pointer"
                onClick={decreaseQuantityHandler}
              >
                <span className="ml-2">-</span>
              </button>
              <span className="px-4 text-lg font-medium">{quantity}</span>
              <button
                className="px-4 py-2 text-lg font-bold hover:cursor-pointer "
                onClick={increaseQuantityHandler}
              >
                <span className="mr-2">+</span>
              </button>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="px-4 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition w-2/5"
            >
              Add to Cart
            </button>
          </div>
          <div className="border mt-6 border-gray-300 rounded-lg p-4 flex items-center justify-between">
            {/* Left Section */}
            <div className="flex items-start gap-2">
              <div>
                <img
                  src="/images/usp-shipping-d.svg"
                  alt=""
                  width={30}
                  height={30}
                  className="mt-1"
                />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 flex items-center space-x-2">
                  <span>Check Delivery Availability</span>
                </h3>
                <p className="text-green-600 font-medium">
                  Dispatch By {dispatchDate}
                </p>
                <p className="text-gray-600">
                  If ordered by
                  <span className="text-red-600 font-medium">Today</span>
                </p>
              </div>
            </div>

            {/* Right Arrow */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>

          {/* Features (Warranty, Shipping, Pay on Delivery, Easy Return) */}
          <div className="mt-6 grid grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
              <img src="/images/usp-warranty-d.svg" />
              <span className="mt-2 text-sm">
                12 Months <br />
                Warranty
              </span>
            </div>
            <div className="flex flex-col items-center">
              <img src="/images/usp-shipping-d.svg" />
              <span className="mt-2 text-sm">
                Free <br />
                Shipping
              </span>
            </div>
            <div className="flex flex-col items-center">
              <img src="/images/usp-pod-d.svg" />
              <span className="mt-2 text-sm">
                Pay on <br />
                Delivery
              </span>
            </div>
            <div className="flex flex-col items-center">
              <img src="/images/usp-return-d.svg" />
              <span className="mt-2 text-sm">
                Easy <br />
                Returns
              </span>
            </div>
          </div>

          {/* Payment Icons */}
          <div className="flex gap-4 my-4">
            <img src="/images/cards.png" className="w-60" alt="" />
          </div>

          {/* Product Description */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Product Description</h3>
            <p className="text-gray-600 leading-relaxed">{item.description}</p>
          </div>
        </div>
      </div>

      <RelatedProducts />
    </>
  );
}

export default SingleProduct;
