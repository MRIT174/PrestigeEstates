import React from "react";
import { MapPin, Bed, Bath, Maximize } from "lucide-react";

const properties = [
  {
    id: 1,
    title: "Modern Downtown Penthouse",
    location: "Manhattan, New York",
    price: "$2,450,000",
    beds: 3,
    baths: 2,
    sqft: 2100,
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    tag: "For Sale",
  },
  {
    id: 2,
    title: "Classic Family Home",
    location: "Westchester, NY",
    price: "$875,000",
    beds: 4,
    baths: 3,
    sqft: 3200,
    image:
      "https://images.unsplash.com/photo-1572120360610-d971b9b78825",
    tag: "Featured",
  },
  {
    id: 3,
    title: "Oceanfront Villa Estate",
    location: "Malibu, California",
    price: "$4,950,000",
    beds: 5,
    baths: 4,
    sqft: 4800,
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
    tag: "Luxury",
  },
  {
    id: 4,
    title: "Prime Commercial Space",
    location: "Financial District, NYC",
    price: "$8,500/mo",
    beds: 0,
    baths: 2,
    sqft: 5500,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
    tag: "For Rent",
  },
];

const FeaturedProperties = () => {
  return (
    <section className="py-16 px-4 md:px-10 bg-base-100">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-primary font-semibold uppercase tracking-wider mb-2">
            Featured Listings
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Discover Premium Properties
          </h2>
          <p className="text-gray-500">
            Hand-picked properties that offer the best value, location, and lifestyle opportunities for discerning buyers.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((item) => (
            <div
              key={item.id}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition duration-300"
            >
              {/* Image */}
              <figure className="relative h-52">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 badge badge-primary">
                  {item.tag}
                </span>
              </figure>

              {/* Card Body */}
              <div className="card-body p-5">
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <MapPin size={16} />
                  {item.location}
                </div>

                <h3 className="text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="text-xl font-bold text-primary">
                  {item.price}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 border-t pt-4 mt-2">
                  {item.beds > 0 && (
                    <div className="flex items-center gap-1">
                      <Bed size={16} /> {item.beds} Beds
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Bath size={16} /> {item.baths} Baths
                  </div>
                  <div className="flex items-center gap-1">
                    <Maximize size={16} /> {item.sqft} sqft
                  </div>
                </div>

                <button className="btn btn-outline btn-primary w-full mt-4">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="btn btn-primary btn-lg">
            View All Properties
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
