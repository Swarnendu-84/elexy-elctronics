import { AiOutlineClose, AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import Breadcrumb from "../components/Breadcrumb";
import { UseCart } from "../components/CartContextProvider";
import { useDispatchDate } from "../components/DispatchDate";
import { useNavigate } from "react-router";

const Cart = () => {
  const {
    cartItem,
    currency,
    updateQuantity,
    removeFromcart,
    shippingPrice,
    totalPrice,
    discountPercent,
    totalDiscount,
  } = UseCart();
  const navigate = useNavigate();
  const dispatchDate = useDispatchDate(3);
  console.log(cartItem);

  return (
    <>
      <Breadcrumb message="Items in Your Cart" />

      {/* Progress Bar - Separate & Centered */}

      {cartItem.length > 0 && (
        <div className="w-full flex justify-center my-6">
          <div className="flex items-center text-xs sm:text-sm md:text-base font-medium space-x-2 sm:space-x-4">
            <span className="text-red-700">1 Cart</span>

            <span className="flex items-center">
              <span className="border-t border-dotted border-gray-400 w-16 sm:w-24"></span>
            </span>

            <span className="text-gray-400">2 Checkout</span>

            <span className="flex items-center">
              <span className="border-t border-dotted border-gray-400 w-16 sm:w-24"></span>
            </span>

            <span className="text-gray-400">3 Thankyou</span>
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className="max-w-[1200px] mx-auto px-4 py-6 flex flex-col md:flex-row gap-6">
        {cartItem.length > 0 ? (
          <>
            {/* Left Side */}
            <div className="md:w-8/12 flex flex-col">
              {/* Cart Summary */}
              <div className="flex items-center justify-between bg-[#FFF0F0] px-4 py-3 rounded-md mb-6">
                <span className="font-medium">
                  {cartItem.length} {cartItem.length > 1 ? "Items" : "Item"} in
                  your cart ({currency}
                  {totalPrice})
                </span>
              </div>

              {/* Cart Items */}
              {cartItem.map((item, index) => {
                return (
                  <div
                    key={index}
                    className="relative border border-gray-200 rounded-lg p-4 mb-6 shadow-sm bg-white"
                  >
                    {/* Remove Button */}
                    <AiOutlineClose
                      onClick={() => removeFromcart(item.id, item.color)}
                      className="absolute top-3 right-3 cursor-pointer text-gray-400 hover:text-red-500"
                      size={18}
                    />

                    <div className="flex items-start gap-4">
                      {/* Product Thumbnail */}
                      <img
                        src={item.image}
                        alt={item.model}
                        className="w-[100px] h-[100px] rounded object-cover"
                      />

                      {/* Product Info */}
                      <div className="flex-1 flex flex-col">
                        <span className="text-gray-500 text-sm">
                          {item.brand}
                        </span>
                        <span className="font-semibold text-lg mb-2">
                          {item.model}
                        </span>

                        {/* Price Row */}
                        <div className="flex items-center gap-2 mb-3">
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

                        {/* Quantity & Color */}
                        <div className="flex items-center gap-3 mb-3">
                          <button
                            className="bg-gray-200 text-black px-2 py-1 rounded hover:bg-gray-300"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.color,
                                item.quantity > 1
                                  ? item.quantity - 1
                                  : removeFromcart(item.id, item.color)
                              )
                            }
                          >
                            <AiOutlineMinus />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            className="bg-gray-200 text-black px-2 py-1 rounded hover:bg-gray-300"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.color,
                                item.quantity + 1
                              )
                            }
                          >
                            <AiOutlinePlus />
                          </button>
                          <p className="ml-2 text-sm text-gray-600">
                            Color: {item.color}
                          </p>
                        </div>

                        {/* Return & Dispatch */}
                        <div className="flex flex-wrap items-center gap-4 mt-2 text-gray-600 text-sm">
                          <span className="flex items-center gap-2">
                            <img
                              src="/images/return.png"
                              className="w-5 h-5"
                              alt="Return"
                            />
                            <span className="font-medium">7 Days Return</span>
                          </span>
                          <span className="flex items-center gap-2">
                            <img
                              src="/images/truck.png"
                              className="w-5 h-5"
                              alt="Dispatch"
                            />
                            <span className="font-medium">
                              Dispatch by {dispatchDate}
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Side - Order Summary */}
            <div className="md:w-4/12 flex flex-col">
              <div className="border border-gray-200 rounded-lg shadow-sm bg-white sticky top-4">
                {/* Savings */}
                <div className="bg-[#F4FEEA] py-4 rounded-t-lg text-center font-medium text-green-700">
                  You’re saving {currency}
                  {totalDiscount} on this purchase
                </div>

                <div className="p-5">
                  <div className="font-bold mb-4">
                    Order Summary ({cartItem.length} Items)
                  </div>
                  <div className="flex justify-between mb-3 text-sm">
                    <span>Order Value</span>
                    <span>
                      {currency}
                      {totalPrice}
                    </span>
                  </div>
                  <div className="flex justify-between mb-3 text-sm">
                    <span>Shipping</span>
                    <span>
                      {totalPrice > 150
                        ? "Free"
                        : `${currency}${shippingPrice}`}
                    </span>
                  </div>
                  <div className="flex justify-between mb-3 text-sm">
                    <span>Product Discount</span>
                    <span>
                      {currency}
                      {totalDiscount}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold mb-6">
                    <span>Grand Total</span>
                    <span>
                      {currency}
                      {totalPrice > 150
                        ? totalPrice
                        : totalPrice + shippingPrice}
                    </span>
                  </div>

                  <button
                    onClick={() => navigate("/checkout")}
                    className="bg-black text-white w-full py-3 rounded-lg hover:bg-gray-900 transition"
                  >
                    Proceed to Checkout
                  </button>

                  <p className="text-center text-sm mt-4 text-gray-600">
                    {totalPrice > 150
                      ? "Your order is eligible for Free Shipping!"
                      : `Shipping Cost: ${currency}${shippingPrice}`}
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="w-full text-center py-10 text-gray-600 text-lg">
            Cart is Empty
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
