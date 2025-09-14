import React from "react";
import Breadcrumb from "../components/Breadcrumb";

function Contact() {
  return (
    <>
      <Breadcrumb />
      <section className="max-w-[1140px] mx-auto px-4 py-3 relative my-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left: Contact Info */}
          <div>
            <h2 className="text-3xl font-bold mb-4">Let’s Collaborate</h2>
            <p className="text-gray-600 mb-6">
              The best electronics products continue to drive innovation in how
              we live, work, and connect. Reach out to us with any questions,
              and our team will be happy to assist you.
            </p>

            <div className="mb-6">
              <h3 className="font-semibold text-lg">Phone:</h3>
              <p>+(2) 123 -456 -789</p>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-lg">Email:</h3>
              <p>support@example.com</p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">Head office:</h3>
              <p>70 Washington Square, New York, NY 10012, USA</p>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-gray-100 rounded-2xl p-8 shadow-md">
            <h3 className="text-2xl font-bold mb-6">Say hello</h3>
            <form className="space-y-5">
              <div>
                <label className="block font-medium mb-1">Name:</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Email:</label>
                <input
                  type="email"
                  className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Phone number:</label>
                <input
                  type="tel"
                  className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Message:</label>
                <textarea
                  rows="4"
                  className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-black"
                ></textarea>
              </div>

              <button
                type="submit"
                className="text-center mt-3 w-6/12 bg-black text-white py-4 rounded-lg text-sm font-medium hover:bg-gray-900"
              >
                Send Now
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
