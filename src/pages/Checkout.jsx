import React from "react";
import Breadcrumb from "../components/Breadcrumb";

import { UseCart } from "../components/CartContextProvider";
import CheckoutForm from "../components/CheckoutForm";

function Checkout() {
  const {
    cartItem,
    currency,
    shippingPrice,
    totalPrice,
    discountPercent,
    totalDiscount,
  } = UseCart();

  return (
    <>
      <Breadcrumb message="Complete Your Purchase" />
      <div className="max-w-[1140px] mx-auto px-4 py-10">
        {cartItem.length > 0 && (
          <>
            {/* Progress Bar */}
            <div className="w-full flex justify-center mb-10">
              <div className="flex items-center text-sm md:text-base font-medium space-x-2 md:space-x-4">
                <span className="text-red-700">1 Cart</span>

                <span className="flex items-center">
                  <span className="border-t border-dotted border-gray-400 w-16 md:w-24"></span>
                </span>

                <span className="text-red-700">2 Checkout</span>

                <span className="flex items-center">
                  <span className="border-t border-dotted border-gray-400 w-16 md:w-24"></span>
                </span>

                <span className="text-gray-400">3 Thankyou</span>
              </div>
            </div>

            {/* Checkout Section */}
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="lg:w-8/12">
                <CheckoutForm />
              </div>

              {/* Order Summary + Cart Section */}
              <div className="lg:w-4/12">
                <div className="lg:sticky lg:top-5 flex flex-col gap-6">
                  {/* Order Summary */}
                  <div className="border border-gray-200 rounded-lg bg-gray-50 p-5 sticky top-1">
                    <h3 className="font-semibold mb-4">ORDER SUMMARY</h3>
                    <div className="flex justify-between mb-2 text-sm">
                      <span>Order Value</span>
                      <span>
                        {currency}
                        {totalPrice}
                      </span>
                    </div>
                    <div className="flex justify-between mb-2 text-sm">
                      <span>Shipping</span>
                      <span className="text-green-600">
                        {totalPrice > 150
                          ? "Free"
                          : `${currency}${shippingPrice}`}
                      </span>
                    </div>
                    <div className="flex justify-between mb-2 text-sm">
                      <span>Product Discount</span>
                      <span>
                        {currency}
                        {totalDiscount}
                      </span>
                    </div>
                    <div className="flex justify-between font-semibold border-t border-gray-200 pt-3 mt-3">
                      <span>Grand Total</span>
                      <span>
                        {currency}
                        {totalPrice > 150
                          ? totalPrice
                          : totalPrice + shippingPrice}
                      </span>
                    </div>
                  </div>

                  {/* Cart Items */}
                  <div className="border border-gray-200 rounded-lg bg-gray-50 px-5 py-4 sticky top-4">
                    <h3 className="font-semibold mb-4">
                      IN YOUR CART ({cartItem.length}{" "}
                      {cartItem.length > 1 ? "Items" : "Item"})
                    </h3>

                    <div className="space-y-4">
                      {cartItem.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg bg-white"
                        >
                          <img
                            src={item.image}
                            alt={item.model}
                            className="w-14 h-14 rounded object-cover"
                          />
                          <div className="flex-1">
                            <p className="text-sm text-gray-400 font-bold mb-1">
                              {item.brand}
                            </p>
                            <p className="text-md font-medium">{item.model}</p>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-bold text-black">
                                {currency}
                                {item.price}
                              </span>
                              <span className="text-gray-400 line-through text-sm">
                                {currency}
                                {item.oldPrice}
                              </span>
                              <span className="text-red-600 text-sm font-medium">
                                {discountPercent(item)}% off
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">
                              Color: {item.color}
                            </p>
                            <p className="text-sm text-gray-600">
                              QTY: {item.quantity}
                            </p>
                            <a
                              href="#"
                              className="text-sm text-blue-600 underline"
                            >
                              Edit Order
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping Info */}
                  <div className="border border-gray-200 rounded-lg bg-gray-50 p-5 text-sm text-gray-700 ">
                    <h3 className="font-semibold mb-2">SHIPPING & DELIVERY</h3>
                    <p className="mb-2">
                      Orders are processed within 1–2 business days. Delivery
                      usually takes 5–7 business days, depending on your
                      location.
                    </p>
                    <a href="#" className="text-blue-600 underline">
                      See Details
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Checkout;
