import React, { useEffect, useState } from "react";
import { Menu, X, Search, Heart, ShoppingCart, User } from "lucide-react";
import { Link, useNavigate } from "react-router";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import { UseCart } from "./CartContextProvider";
import { UseData } from "../api/AllproductsContext";
import { UseWishlist } from "./WishlistContext";

function NavMenu() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filtered, setFiltered] = useState([]);

  const navigate = useNavigate();
  const { cartItem } = UseCart();
  const { products } = UseData();
  const { wishlist } = UseWishlist();

  // Handle search submit
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
      setSearchOpen(false);
    }
  };

  // Filter suggestions when typing
  useEffect(() => {
    if (searchQuery.trim()) {
      const filteredresult = products.filter((item) =>
        `${item.model}${item.brand}${item.name}${item.shortDesc}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      );
      setFiltered(filteredresult);
    } else {
      setFiltered([]);
    }
  }, [searchQuery, products]);

  const handleSelectProduct = (product) => {
    navigate(`/search?query=${encodeURIComponent(product.model)}`);
    setFiltered([]);
    setSearchQuery("");
    setSearchOpen(false);
  };

  return (
    <div className="bg-white">
      {/* Navbar */}
      <nav className="bg-white text-gray-900 px-4 py-3 shadow-sm">
        <div className="max-w-[1140px] mx-auto flex items-center justify-between relative">
          {/* Left - Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setOpen(true)}>
            <Menu size={28} />
          </button>

          {/* Left - Desktop Menu */}
          <ul className="hidden md:flex space-x-9 font-medium py-4">
            <li>
              <Link
                to="/"
                className="hover:text-gray-500 font-normal uppercase"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                className="hover:text-gray-500 font-normal uppercase"
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="hover:text-gray-500 font-normal uppercase"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-gray-500 font-normal uppercase"
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* Middle - Logo */}
          <div className="flex-shrink-0">
            <Link to="/">
              <img src="/images/logo.png" alt="Logo" className="h-10 mx-auto" />
            </Link>
          </div>

          {/* Right - Search + Icons */}
          <div className="flex items-center space-x-4 relative">
            {/* Desktop Search */}
            <form onSubmit={handleSearch} className="hidden md:block relative">
              <div className="flex items-center border border-gray-300 rounded-md px-2">
                <input
                  type="text"
                  placeholder="Search"
                  className="outline-none px-2 py-1 text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search size={18} className="text-gray-500" />
              </div>

              {/* Suggestions */}
              {filtered.length > 0 && (
                <ul className="absolute max-h-96 overflow-y-scroll top-full left-0 w-64 bg-white border border-gray-200 rounded-md shadow-lg mt-1 z-50">
                  {filtered.map((product) => (
                    <li
                      key={product.id}
                      onClick={() => handleSelectProduct(product)}
                      className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.model}
                        className="w-10 h-10 object-cover rounded"
                      />
                      <span className="text-sm">{product.model}</span>
                    </li>
                  ))}
                </ul>
              )}
            </form>

            {/* Mobile Search Toggle Button */}
            <button
              className="md:hidden hover:text-gray-500"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={22} className="text-gray-500" />
            </button>

            {/* Wishlist */}
            <div
              className="relative hover:cursor-pointer"
              onClick={() => navigate("/wishlist")}
            >
              <Heart size={22} />
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {wishlist.length}
              </span>
            </div>

            {/* Cart */}
            <div
              className="relative hover:cursor-pointer"
              onClick={() => navigate("/cart")}
            >
              <ShoppingCart size={22} />
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartItem.length}
              </span>
            </div>

            {/* User */}
            <div className="relative">
              <SignedOut>
                <button className="hover:text-gray-500">
                  <SignInButton className="cursor-pointer hide-signin " />
                  <User size={22} />
                </button>
              </SignedOut>
              <SignedIn>
                <UserButton />
              </SignedIn>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Search Bar */}
      <div
        className={`fixed top-0 left-0 right-0 bg-white shadow-md px-4 py-3 transform transition-transform duration-300 ${
          searchOpen ? "translate-y-0" : "-translate-y-full"
        } md:hidden z-50`}
      >
        <form onSubmit={handleSearch} className="relative flex items-center">
          <input
            type="text"
            placeholder="Search"
            className="outline-none px-3 py-2 text-sm border border-gray-300 rounded-md w-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />
          <button type="submit" className="absolute right-10 text-gray-500">
            <Search size={18} />
          </button>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="absolute right-2 text-gray-500"
          >
            <X size={20} />
          </button>
        </form>

        {/* Suggestions */}
        {filtered.length > 0 && (
          <ul className="mt-2 max-h-80 overflow-y-scroll bg-white border border-gray-200 rounded-md shadow-lg z-50">
            {filtered.map((product) => (
              <li
                key={product.id}
                onClick={() => handleSelectProduct(product)}
                className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer"
              >
                <img
                  src={product.image}
                  alt={product.model}
                  className="w-10 h-10 object-cover rounded"
                />
                <span className="text-sm">{product.model}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Mobile Off-Canvas Menu */}
      <div
        className={`fixed inset-0 z-40 transition-transform transform ${
          open ? "translate-x-0" : "-translate-x-full"
        } md:hidden`}
      >
        <div className="relative bg-white w-64 h-full shadow-lg p-6">
          {/* Close Button */}
          <button
            className="absolute top-4 right-4 text-gray-700"
            onClick={() => setOpen(false)}
          >
            <X size={28} />
          </button>

          {/* Menu Items */}
          <ul className="space-y-6 mt-10 text-lg font-medium">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/shop">Shop</Link>
            </li>
            <li>
              <Link to="/about" onClick={() => setOpen(false)}>
                About
              </Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default NavMenu;
