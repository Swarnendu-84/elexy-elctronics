import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ClerkProvider } from "@clerk/clerk-react";
import { ProductProvider } from "./api/AllproductsContext.jsx";
import { CartProvider } from "./components/CartContextProvider.jsx";
import { WishlistProvider } from "./components/WishlistContext.jsx";
// import { ProductProvider } from "./api/Allproducts.jsx";
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
if (!PUBLISHABLE_KEY) {
  throw new Error("Add your Clerk Publishable Key to the .env file");
}
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ProductProvider>
      <CartProvider>
        <WishlistProvider>
          <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
            <App />
          </ClerkProvider>
        </WishlistProvider>
      </CartProvider>
    </ProductProvider>
  </StrictMode>
);
