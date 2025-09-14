import React from "react";
import { Eye, Heart, ShoppingCart } from "lucide-react";
import { IoStarSharp } from "react-icons/io5";
import { useNavigate } from "react-router";
import { UseCart } from "./CartContextProvider";
import { UseWishlist } from "./WishlistContext";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = UseCart();
  const { toggleWishlist, isInWishlist } = UseWishlist();

  const color = product.colors ? product.colors[0].name : "";
  const inWishlist = isInWishlist(product, color);

  const handleAddtoCart = () => {
    addToCart(product, 1, color);
    navigate("/cart");
  };

  const discountPercent = Math.trunc(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  return (
    <div className="relative group bg-white rounded-[20px] md:p-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
      {/* Sale Tag */}
      {product.sale && (
        <h4 className="px-3 uppercase py-0.5 z-20 rounded-tr-3xl rounded-br-3xl absolute top-2 md:top-7 md:left-4 bg-[#E65151] text-white">
          Sale
        </h4>
      )}

      {/* Image */}
      <div className="relative flex justify-center bg-gray-100 rounded-[20px] p-2">
        <img
          src={product.image}
          alt={product.model}
          className="rounded-[12px]"
        />

        {/* Hover Icons */}
        <div className="absolute bottom-0 md:top-4 md:right-4 flex md:flex-col gap-3 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => navigate(`/shop/${product.id}`)}
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-black hover:text-white transition-colors duration-300"
          >
            <Eye size={18} />
          </button>

          {/* Wishlist Toggle */}
          <button
            onClick={() => toggleWishlist(product, color)}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
              inWishlist
                ? "bg-red-500 text-white"
                : "bg-white hover:bg-black hover:text-white"
            }`}
          >
            <Heart size={18} />
          </button>

          <button
            onClick={handleAddtoCart}
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-black hover:text-white transition-colors duration-300"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="space-y-3 text-left">
        <div className="flex items-center mt-4 text-sm text-gray-600">
          <span className="flex gap-1 items-center mr-3 px-2 py-1 border border-gray-300 rounded-4xl">
            {product.rating}
            <IoStarSharp className="text-[#C7A930]" />
          </span>
          <span>({product.ratingCount})</span>
        </div>

        <h3 className="mt-2 font-semibold text-gray-900">
          {product.brand} | {product.model}
        </h3>
        <p className="text-sm text-gray-600">{product.shortDesc}</p>

        {/* Price */}
        <div className="mt-2 flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">
            ${product.price}
          </span>
          <span className="line-through text-gray-500">
            ${product.oldPrice}
          </span>
          <span className="text-red-500 font-semibold">
            {discountPercent}% OFF
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
