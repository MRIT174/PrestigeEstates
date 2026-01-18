import { getSingleProperty } from "@/actions/server/properties";
import { Bed, Bath, Maximize, MapPin } from "lucide-react";
import { notFound } from "next/navigation";

export default async function PropertyDetailsPage({ params }) {
  // ✅ FIX: await params
  const { id } = await params;

  const property = await getSingleProperty(id);

  if (!property) {
    notFound();
  }

  return (
    <section className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-indigo-100 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-0">
            {/* Image Left */}
            <div className="relative h-72 sm:h-96 md:h-full">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content Right */}
            <div className="p-6 sm:p-10 flex flex-col justify-center">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                {property.title}
              </h1>

              <div className="flex items-center gap-2 text-gray-500 mb-6">
                <MapPin size={16} />
                <span>{property.location}</span>
              </div>

              <div className="flex items-center mb-6 text-primary text-xl font-semibold px-4 py-2">
                <span>{property.price}</span>
              </div>

              {/* Info */}
              <div className=" flex gap-4 mb-6">
                <div className="flex-1 flex flex-col items-center bg-gray-100 rounded-xl justify-center p-4">
                  <Bed size={18} className="text-primary mb-1" />
                  <span className="text-sm text-gray-500">Beds</span>
                  <span className="font-semibold">{property.beds}</span>
                </div>
                <div className="flex-1 flex flex-col items-center bg-gray-100 rounded-xl justify-center p-4">
                  <Bath size={18} className="text-primary mb-1" />
                  <span className="text-sm text-gray-500">Baths</span>
                  <span className="font-semibold">{property.baths}</span>
                </div>
                <div className="flex-1 flex flex-col items-center bg-gray-100 rounded-xl justify-center p-4">
                  <Maximize size={18} className="text-primary mb-1" />
                  <span className="text-sm text-gray-500">Area</span>
                  <span className="font-semibold">{property.sqft} sqft</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {property.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
