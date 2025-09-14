import React from "react";
import { UseWishlist } from "../components/WishlistContext";
import WishlistCard from "../components/WishlistCard";
import Breadcrumb from "../components/Breadcrumb";

function Wishlist() {
  const { wishlist } = UseWishlist();

  return (
    <>
      <Breadcrumb />
      <div className="max-w-[1140px] mx-auto px-4 py-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {wishlist.length > 0 ? (
            wishlist.map((product, index) => (
              <WishlistCard key={index} product={product} />
            ))
          ) : (
            <div className="w-[1140px] py-5 text-center">
              <p>Your Wishlist is Empty</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Wishlist;
