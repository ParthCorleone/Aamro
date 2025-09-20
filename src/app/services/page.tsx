"use client";
import Link from "next/link";
import { useState } from "react";

interface Service {
  title: string;
  description: string;
  duration: string;
}

const services: Service[] = [
  {
    title: "Manicure & Pedicure",
    description:
      "Complete nail care including manicures, pedicures, and nail art with premium products.",
    duration: "30-120 mins",
  },
  {
    title: "Hair Styling & Cut",
    description:
      "Professional haircuts, styling, and coloring services with the latest trends and techniques.",
    duration: "60-90 mins",
  },
  {
    title: "Bridal Packages",
    description:
      "Complete bridal beauty packages including hair, makeup, and nail services for your special day.",
    duration: "3-5 hours",
  },
  {
    title: "Facial Treatments",
    description:
      "Revitalizing facials tailored to your skin type using luxury skincare products.",
    duration: "45-90 mins",
  },
  {
    title: "Massage Therapy",
    description:
      "Relax and rejuvenate with full-body massages designed to relieve stress and tension.",
    duration: "60-120 mins",
  },
  {
    title: "Makeup Services",
    description:
      "Professional makeup for parties, events, and photoshoots with premium products.",
    duration: "60-90 mins",
  },
];

export default function ServicesPage() {
  const [search, setSearch] = useState("");

  const filteredServices = services.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="flex flex-wrap justify-between items-center px-4 sm:px-8 py-4 sm:py-6 shadow bg-white">
        <h1 className="text-xl sm:text-2xl font-bold text-black">Aamro</h1>
        <nav className="flex flex-wrap gap-2 sm:gap-4 mt-2 sm:mt-0">
          <Link
            href="/"
            className="px-3 sm:px-4 py-2 rounded bg-white border text-black text-sm sm:text-base"
          >
            Services
          </Link>
          <Link
            href="/book-appointment"
            className="px-3 sm:px-4 py-2 rounded bg-white border text-black text-sm sm:text-base"
          >
            Book Appointment
          </Link>
        </nav>
      </header>

      {/* Search Bar */}
      <div className="max-w-4xl mx-auto mb-10 mt-8 px-4 sm:px-0">
        <label htmlFor="service-search" className="sr-only">
            Search Services
        </label>
        <input
          id="service-search"
          type="text"
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full text-black p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black text-sm sm:text-base"
        />
      </div>

      {/* Services Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-0">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center text-black">
          All Our Services
        </h2>

        <div
          className="
            grid gap-6
            grid-cols-2
            lg:grid-cols-3
          "
          style={{ minHeight: "80vh" }} // keeps enough space for ~3 rows
        >
          {filteredServices.map((service, i) => (
            <div
              key={service.title}
              className="bg-white rounded-lg shadow flex flex-col overflow-hidden h-[280px] my-1 sm:h-[320px]"
            >
              {/* Image placeholder */}
              <div className="h-24 sm:h-32 bg-orange-300 flex items-center justify-center text-lg sm:text-xl font-bold text-white">
                IMG
              </div>
              <div className="p-4 flex flex-col flex-1">
                <h4 className="font-bold mb-1 text-black text-sm sm:text-base">
                  {service.title}
                </h4>
                <p className="text-gray-700 mb-2 text-xs sm:text-sm flex-1">
                  {service.description}
                </p>
                <div className="text-[11px] sm:text-xs text-gray-500">
                  {service.duration}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
