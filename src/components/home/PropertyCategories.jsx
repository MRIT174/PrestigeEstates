import React from "react";
import { Building2, Home, Castle, Landmark } from "lucide-react";

const categories = [
  {
    icon: Building2,
    name: "Apartments",
    count: 1250,
    description: "Modern living spaces in prime locations",
  },
  {
    icon: Home,
    name: "Houses",
    count: 890,
    description: "Family homes with character and charm",
  },
  {
    icon: Castle,
    name: "Villas",
    count: 340,
    description: "Luxury estates with premium amenities",
  },
  {
    icon: Landmark,
    name: "Commercial",
    count: 520,
    description: "Office spaces and retail properties",
  },
];

const PropertyCategories = () => {
  return (
    <section className="py-16 px-4 md:px-10 bg-base-200">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-primary font-semibold uppercase tracking-wider mb-2">
            Browse by Category
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Property Types
          </h2>
          <p className="text-gray-500">
            Find exactly what you're looking for with our curated property categories.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              key={category.name}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer text-center p-8"
            >
              <div className="w-16 h-16 mx-auto mb-5 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition">
                <category.icon className="w-8 h-8 text-primary" />
              </div>

              <h3 className="text-xl font-semibold mb-2">
                {category.name}
              </h3>

              <p className="text-gray-500 text-sm mb-3">
                {category.description}
              </p>

              <p className="text-primary font-semibold">
                {category.count.toLocaleString()} Listings
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyCategories;
