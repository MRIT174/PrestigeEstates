import { getProperties } from "@/actions/server/properties";
import Link from "next/link";
import { Bed, Bath, Maximize, MapPin } from "lucide-react";

export default async function PropertiesPage() {
  const properties = await getProperties();

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((item) => (
            <div key={item._id} className="card bg-white shadow-lg">
              <figure className="h-52">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              </figure>

              <div className="card-body p-4">
                <h2 className="font-bold text-lg">{item.title}</h2>

                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <MapPin size={14} /> {item.location}
                </div>

                <p className="text-primary font-bold">{item.price}</p>

                <div className="flex gap-3 text-sm text-gray-500">
                  <span><Bed size={14}/> {item.beds}</span>
                  <span><Bath size={14}/> {item.baths}</span>
                  <span><Maximize size={14}/> {item.sqft}</span>
                </div>

                {/* 🔥 THIS LINK MUST MATCH FOLDER */}
                <Link
                  href={`/properties/${item._id}`}
                  className="btn btn-outline btn-primary mt-3"
                >
                  View Details
                </Link>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
