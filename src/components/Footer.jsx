import React from "react";
import {
  FaPhone,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { Link } from "react-router";
export default function Footer() {
  return (
    <footer className="bg-black text-gray-300">
      {/* Newsletter Section */}
      <div className="max-w-[1140px] mx-auto relative -top-10">
        <div className="bg-[#F02617] rounded-2xl p-8 mt-10 mb-12 flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Left Content */}
          <div className="text-white max-w-lg">
            <h2 className="text-2xl font-bold">We Are Ready To Help</h2>
            <p className="mt-2 text-sm">
              For information consult with our expert members
            </p>
          </div>

          {/* Right Subscribe Box */}
          <div className="flex w-full lg:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 h-[48px] bg-white rounded-xl w-full lg:w-80 text-black outline-none"
            />
            <button className="bg-black h-[42px] text-white px-6 py-2 -ml-10 my-1 rounded-xl hover:bg-gray-800 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-[1140px] mx-auto px-6 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 */}
          <div>
            <img
              src="/images/logo-white.png"
              alt="Logo"
              className="w-32 mb-4"
            />
            <p className="text-sm mb-4">
              4517 Washington Ave. Manchester, Kentucky 39495
            </p>

            {/* Phone */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 flex items-center justify-center bg-[#D7261F] rounded-full">
                <img src="/images/telephone-sm.png" alt="telephone" />
              </div>
              <span>1-800-654-3210</span>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 flex items-center justify-center bg-[#D7261F] rounded-full">
                <img src="/images/email.png" alt="email" />
              </div>
              <span>info@example.com</span>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4">
              <a
                href="#"
                className="hover:bg-white hover:text-black px-2 py-2 border border-white rounded-4xl"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="hover:bg-white hover:text-black px-2 py-2 border border-white rounded-4xl"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="hover:bg-white hover:text-black px-2 py-2 border border-white rounded-4xl"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                className="hover:bg-white hover:text-black px-2 py-2 border border-white rounded-4xl"
              >
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-white font-semibold mb-4">Find It Fast</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="category/earbud" className="hover:text-white">
                  Earbuds
                </Link>
              </li>
              <li>
                <Link to="category/headphone" className="hover:text-white">
                  Headphones
                </Link>
              </li>
              <li>
                <Link to="category/smartwatch" className="hover:text-white">
                  Smartwatches
                </Link>
              </li>
              <li>
                <Link to="category/powerbank" className="hover:text-white">
                  Powerbank
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-white font-semibold mb-4">Service us</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Order Tracking
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Our Products
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Shipping
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Help
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Return
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-4">
        <div className="max-w-[1140px] mx-auto px-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400">
          <p>
            © 2025 <span className="text-white">Elexy</span> - Ecommerce
            Technology. All Rights Reserved.
          </p>
          <img
            src="/images/payment-cards.png"
            alt="Payment Cards"
            className="mt-3 sm:mt-0 w-40"
          />
        </div>
      </div>
    </footer>
  );
}
