import React from "react";
import { Truck, ShieldCheck, Headset, RotateCcw } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: <img src="images/truck.png" alt="truck" />,
      heading: "Free Shipping",
      text: "On orders over $150",
    },
    {
      icon: <img src="images/secure.png" alt="secure" />,
      heading: "Secure Payment",
      text: "All cards accepted",
    },
    {
      icon: <img src="images/customercare.png" alt="customercare" />,
      heading: "Help Center",
      text: "24/7 Support System",
    },
    {
      icon: <img src="images/return.png" alt="return" />,
      heading: "Trust Pay",
      text: "Easy Return Policy",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:text-left gap-4 p-5  rounded-2xl "
          >
            {/* Icon */}
            <div className="flex items-center justify-center w-14 h-14 bg-white">
              {feature.icon}
            </div>

            {/* Text */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {feature.heading}
              </h3>
              <p className="text-gray-600 text-sm">{feature.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
