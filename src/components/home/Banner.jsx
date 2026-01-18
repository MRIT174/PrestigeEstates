import React from "react";

const Banner = () => {
  return (
    <div
      className="relative w-full min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://thumbs.dreamstime.com/b/modern-real-estate-creative-abstract-house-building-city-construction-concept-evening-outdoor-urban-view-homes-46298146.jpg?w=1200')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 w-full px-4 md:px-10 lg:px-20 text-center text-white">
        <div className="max-w-4xl mx-auto space-y-6">

          
          <h2 className="text-lg sm:text-xl md:text-2xl">
            Find Your Perfect Place to Live
          </h2>
          
          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold">
            Discover Your Dream Home
          </h1>

          <p className="text-sm sm:text-md md:text-lg text-gray-200">
            Explore thousands of premium properties for sale and rent. From modern apartments to luxury villas, your dream home awaits.
          </p>

          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row items-center gap-3 justify-center mt-6">
            <input
              type="text"
              placeholder="Search by city, neighborhood, or property type..."
              className="input input-bordered w-full sm:w-96 text-black"
            />
            <button className="btn btn-secondary w-full sm:w-auto">
              Search
            </button>
          </div>

          {/* Explore Button */}
          <div className="mt-6">
            <button className="btn btn-primary btn-lg">
              Explore Properties
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
