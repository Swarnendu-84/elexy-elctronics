import React from "react";
// import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router";
// import { Route } from "lucide-react";
import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductDetails from "./pages/ProductDetails";
import ScrollToTop from "./components/ScrollToTop";
import SearchItems from "./pages/SearchItems";
import Checkout from "./pages/Checkout";
import Thankyou from "./pages/Thankyou";
import Wishlist from "./pages/Wishlist";
import Category from "./components/Category";
import CategoryPage from "./pages/CategoryPage";

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/shop/:id" element={<ProductDetails />} />
        <Route path="/search" element={<SearchItems />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/thankyou" element={<Thankyou />} />
        <Route path="/" element={<Category />} />
        <Route path="/category/:categoryName" element={<CategoryPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
