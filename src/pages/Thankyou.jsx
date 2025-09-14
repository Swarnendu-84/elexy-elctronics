import { Check } from "lucide-react";
import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import { useDispatchDate } from "../components/DispatchDate";

const Thankyou = () => {
  const deliveryDate = useDispatchDate({ daysToDispatch: 7 });
  return (
    <>
      <Breadcrumb message="Thanks for shopping with us!" />
      <div className="max-w-[1140px] mx-auto px-4 py-10 text-center">
        {/* Progress Bar */}
        <div className="flex justify-center mb-12 text-sm sm:text-base font-medium">
          <span className="text-red-600">1 Cart</span>
          <span className="flex items-center mx-2 sm:mx-4">
            <span className="border-t border-dotted border-gray-400 w-16 sm:w-24"></span>
          </span>
          <span className="text-red-600">2 Checkout</span>
          <span className="flex items-center mx-2 sm:mx-4">
            <span className="border-t border-dotted border-gray-400 w-16 sm:w-24"></span>
          </span>
          <span className="text-red-600">3 Thankyou</span>
        </div>

        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full border border-green-500 flex items-center justify-center">
            <Check className="text-green-600 w-10 h-10" strokeWidth={3} />
          </div>
        </div>

        {/* Order Placed Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold mb-3">Order Placed</h2>

        {/* Message */}
        <p className="text-gray-600 text-sm sm:text-base">
          Thank you for your order. Your order will reach on or before{" "}
          <span className="font-medium">{deliveryDate}</span>
        </p>
      </div>
    </>
  );
};

export default Thankyou;
