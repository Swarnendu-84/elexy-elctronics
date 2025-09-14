import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Country, State } from "country-state-city";
import { useNavigate } from "react-router";

function CheckoutForm() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [selectedCountry, setSelectedCountry] = useState("");

  const countries = Country.getAllCountries();
  const states = selectedCountry
    ? State.getStatesOfCountry(selectedCountry)
    : [];

  const onSubmit = (data) => {
    console.log("Form data:", data);
    navigate("/thankyou");
  };

  return (
    <div>
      {/* Billing Details */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className="text-lg font-semibold mb-6">BILLING DETAILS</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* First Name */}
          <div>
            <input
              type="text"
              {...register("fname", { required: "Please enter first name" })}
              placeholder="FIRST NAME"
              className="w-full border border-gray-300 rounded px-3 py-3 text-sm"
            />
            {errors.fname && (
              <span className="text-sm text-red-500">
                {errors.fname.message}
              </span>
            )}
          </div>

          {/* Last Name */}
          <div>
            <input
              type="text"
              placeholder="LAST NAME"
              {...register("lname", { required: "Please enter last name" })}
              className="w-full border border-gray-300 rounded px-3 py-3 text-sm"
            />
            {errors.lname && (
              <span className="text-sm text-red-500">
                {errors.lname.message}
              </span>
            )}
          </div>

          {/* Country */}
          <div>
            <select
              className="w-full border border-gray-300 rounded px-3 py-3 text-sm"
              {...register("country", { required: "Please select country" })}
              onChange={(e) => setSelectedCountry(e.target.value)}
            >
              <option value="">Select Country</option>
              {countries.map((c) => (
                <option key={c.isoCode} value={c.isoCode}>
                  {c.name}
                </option>
              ))}
            </select>
            {errors.country && (
              <span className="text-sm text-red-500">
                {errors.country.message}
              </span>
            )}
          </div>

          {/* State */}
          <div>
            <select
              className="w-full border border-gray-300 rounded px-3 py-3 text-sm"
              {...register("state", { required: "Please select state" })}
            >
              <option value="">Select State</option>
              {states.map((s) => (
                <option key={s.isoCode} value={s.isoCode}>
                  {s.name}
                </option>
              ))}
            </select>
            {errors.state && (
              <span className="text-sm text-red-500">
                {errors.state.message}
              </span>
            )}
          </div>

          {/* Address */}
          <div className="md:col-span-2">
            <input
              type="text"
              placeholder="ADDRESS"
              {...register("address", {
                required: "Please enter billing address",
              })}
              className="w-full border border-gray-300 rounded px-3 py-3 text-sm"
            />
            {errors.address && (
              <span className="text-sm text-red-500">
                {errors.address.message}
              </span>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="text"
              {...register("email", {
                required: "Please enter your email address",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter valid email address",
                },
              })}
              placeholder="EMAIL"
              className="w-full border border-gray-300 rounded px-3 py-3 text-sm"
            />
            {errors.email && (
              <span className="text-sm text-red-500">
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Phone */}
          <div>
            <input
              type="text"
              maxLength={10}
              placeholder="PHONE"
              {...register("phone", {
                required: "Please enter your phone number",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter valid 10-digit phone number",
                },
              })}
              onInput={(e) =>
                (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
              }
              className="w-full border border-gray-300 rounded px-3 py-3 text-sm"
            />
            {errors.phone && (
              <span className="text-sm text-red-500">
                {errors.phone.message}
              </span>
            )}
          </div>

          {/* Zip */}
          <div>
            <input
              type="text"
              maxLength={6}
              placeholder="ZIP"
              {...register("zip", {
                required: "Please enter zip code",
                pattern: {
                  value: /^[0-9]{6}$/,
                  message: "Enter valid 6-digit zip code",
                },
              })}
              onInput={(e) =>
                (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
              }
              className="w-full border border-gray-300 rounded px-3 py-3 text-sm"
            />
            {errors.zip && (
              <span className="text-sm text-red-500">{errors.zip.message}</span>
            )}
          </div>

          {/* Town */}
          <div>
            <input
              type="text"
              placeholder="TOWN"
              {...register("town", { required: "Please enter town" })}
              className="w-full border border-gray-300 rounded px-3 py-3 text-sm"
            />
            {errors.town && (
              <span className="text-sm text-red-500">
                {errors.town.message}
              </span>
            )}
          </div>
        </div>

        {/* Payment Details */}
        {/* Payment Details */}
        <h2 className="text-lg font-semibold mb-4">PAYMENT DETAILS</h2>
        <div className="flex gap-2 mb-4">
          <img src="/images/cards.png" alt="Cards" className="h-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Payment Method */}
          <div>
            <select
              className="w-full border border-gray-300 rounded px-3 py-3 text-sm"
              {...register("paymentMethod", {
                required: "Please select payment method",
              })}
            >
              <option value="">Select Payment Method</option>
              <option value="credit">Visa</option>
              <option value="debit">Master Card</option>
              <option value="upi">Discover</option>
              <option value="paypal">Ammex</option>
            </select>
            {errors.paymentMethod && (
              <span className="text-sm text-red-500">
                {errors.paymentMethod.message}
              </span>
            )}
          </div>

          {/* Expiry Month */}
          <div>
            <select
              className="w-full border border-gray-300 rounded px-3 py-3 text-sm"
              {...register("expiryMonth", {
                required: "Please select expiry month",
              })}
            >
              <option value="">Month</option>
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
            {errors.expiryMonth && (
              <span className="text-sm text-red-500">
                {errors.expiryMonth.message}
              </span>
            )}
          </div>

          {/* Expiry Year */}
          <div>
            <select
              className="w-full border border-gray-300 rounded px-3 py-3 text-sm"
              {...register("expiryYear", {
                required: "Please select expiry year",
              })}
            >
              <option value="">Year</option>
              {Array.from({ length: 10 }, (_, i) => {
                const year = new Date().getFullYear() + i;
                return (
                  <option key={year} value={year}>
                    {year}
                  </option>
                );
              })}
            </select>
            {errors.expiryYear && (
              <span className="text-sm text-red-500">
                {errors.expiryYear.message}
              </span>
            )}
          </div>

          {/* CVV */}
          <div>
            <input
              type="text"
              maxLength={3}
              placeholder="CVV"
              {...register("cvv", {
                required: "Please enter CVV",
                pattern: {
                  value: /^[0-9]{3}$/,
                  message: "Enter valid 3-digit CVV",
                },
              })}
              onInput={(e) =>
                (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
              }
              className="w-full border border-gray-300 rounded px-3 py-3 text-sm"
            />
            {errors.cvv && (
              <span className="text-sm text-red-500">{errors.cvv.message}</span>
            )}
          </div>
        </div>

        {/* Terms */}
        <div className="flex items-center gap-2 mb-6">
          <input
            type="checkbox"
            className="accent-red-600"
            {...register("agree", { required: "Please agree terms" })}
          />
          <label className="text-sm text-gray-700">
            I read and I agree to the terms & conditions
          </label>
        </div>
        <div className="w-full">
          {errors.agree && (
            <span className="text-sm text-red-500">{errors.agree.message}</span>
          )}
        </div>

        {/* Submit Button */}
        <div className="w-full">
          <button
            type="submit"
            className="text-center mt-3 w-6/12 bg-black text-white py-4 rounded-lg text-sm font-medium hover:bg-gray-900"
          >
            PLACE ORDER
          </button>
        </div>
      </form>
    </div>
  );
}

export default CheckoutForm;
