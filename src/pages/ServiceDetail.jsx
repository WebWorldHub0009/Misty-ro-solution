// src/pages/ServiceDetailPage.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import servicesData from "../data/ServiceData"; 


export default function ServiceDetailPage() {
  const { route } = useParams();
  const service = servicesData.find((s) => s.route === `/services/${route}`);

  if (!service) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100 font-modern">
        <h2 className="text-3xl font-heading font-bold text-[#0077B6]">
          Service Not Found
        </h2>
      </div>
    );
  }

  return (
    <>
      <div className="relative bg-gradient-to-b from-[#f5fafd] via-[#ebf8ff] to-[#ffffff] font-modern min-h-screen">
        {/* Decorative Background */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <svg
            className="w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 800 800"
          >
            <defs>
              <pattern
                id="grid"
                width="50"
                height="50"
                patternUnits="userSpaceOnUse"
              >
                <path d="M50 0H0V50" stroke="#00AEEF" strokeWidth="0.4" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-8">
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-center text-[#023E8A] mb-4">
            {service.title}
          </h1>

          {/* Quote */}
          <p className="text-center text-lg md:text-xl italic text-[#0077B6]/80 mb-8 font-modern">
            “{service.quote}”
          </p>

          {/* Subtitle */}
          <h3 className="text-center text-2xl md:text-3xl font-heading font-medium text-[#0096C7] mb-12">
            {service.subtitle}
          </h3>

          {/* Image + Overview */}
          <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
            <div className="md:w-1/2">
              <img
                src={service.img}
                alt={service.title}
                className="w-full rounded-3xl shadow-2xl border border-[#CAF0F8] hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="md:w-1/2">
              <h4 className="text-3xl font-heading font-semibold mb-3 text-[#023E8A]">
                Overview
              </h4>
              <p className="text-[#03045E] text-base md:text-lg leading-relaxed font-modern">
                {service.overview}
              </p>
            </div>
          </div>

          {/* Features + Why Us */}
          <div className="flex flex-col md:flex-row items-start gap-12 mb-8">
            {/* Features */}
            <div className="md:w-1/2  p-4  transition-all duration-500">
              <h4 className="text-3xl font-heading font-semibold mb-4 text-[#023E8A]">
                Features
              </h4>
              <ul className="list-disc list-inside space-y-3 text-[#03045E] text-base md:text-lg font-modern">
                {service.features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
            </div>

            {/* Why Us */}
            <div className="md:w-1/2 p-8  transition-all duration-500">
              <h4 className="text-3xl font-heading font-semibold mb-4 text-[#023E8A]">
                Why Choose Us
              </h4>
              <p className="text-[#03045E] text-base md:text-lg leading-relaxed font-modern">
                {service.whyUs}
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <Link
              to="/contact"
              className="inline-block bg-gradient-to-r from-[#0077B6] via-[#00B4D8] to-[#48CAE4] text-white font-modern font-semibold px-10 py-4 rounded-full shadow-lg hover:scale-105 hover:shadow-2xl transition-transform duration-300"
            >
              Contact Us Now
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
