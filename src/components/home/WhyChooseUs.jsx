import React from "react";
import { Shield, CheckCircle, DollarSign, Headphones } from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Trusted Agents",
    description:
      "Work with certified professionals who understand your needs and local markets.",
  },
  {
    icon: CheckCircle,
    title: "Verified Listings",
    description:
      "Every property is thoroughly vetted and verified for accuracy and legitimacy.",
  },
  {
    icon: DollarSign,
    title: "Best Price Guarantee",
    description:
      "Competitive pricing with transparent fees. No hidden costs or surprises.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Our dedicated team is always available to assist you at every step.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 px-4 md:px-10 bg-slate-900 text-blue-500">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-blue-500 font-semibold uppercase tracking-wider mb-3">
            Why Prestige Estates
          </p>
          <h2 className="text-3xl text-white md:text-4xl font-bold mb-4">
            The Trusted Choice for Real Estate
          </h2>
          <p className="text-primary-content/70 text-lg">
            We've helped thousands of families find their perfect home. Here's why clients choose us.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="text-center bg-primary-focus/40 rounded-2xl p-8 hover:bg-primary-focus/60 transition duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-white/10 flex items-center justify-center">
                <benefit.icon className="w-8 h-8 text-blue-500" />
              </div>

              <h3 className="text-xl text-white font-semibold mb-3">
                {benefit.title}
              </h3>

              <p className="text-primary-content/70 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
