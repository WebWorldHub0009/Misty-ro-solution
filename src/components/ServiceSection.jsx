import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

import "swiper/css";
import "swiper/css/pagination";

// 💧 Misty RO service images (replace with your actual assets)
import install from "../assets/home/R3.png";
import service from "../assets/home/R4.png";
import filter from "../assets/home/R5.png";
import amc from "../assets/home/R6.png";
import testing from "../assets/home/R7.png";
import upgrade from "../assets/home/R8.png";

const colors = {
  primary: "#00B4D8", // Aqua Blue
  secondary: "#0077B6", // Deep Ocean
  accent: "#90E0EF", // Sky Cyan
  dark: "#1C1C1C", // Charcoal
  light: "#FFFFFF", // White
};

const services = [
  { title: "RO Installation", slug: "ro-installation", image: install },
  { title: "RO Servicing & Maintenance", slug: "ro-servicing", image: service },
  { title: "RO Filter Replacement", slug: "ro-filter-replacement", image: filter },
  { title: "Annual Maintenance Contract (AMC)", slug: "ro-amc", image: amc },
  { title: "Water Quality Testing", slug: "water-testing", image: testing },
  { title: "RO System Upgrade", slug: "ro-upgrade", image: upgrade },
];

export default function ServicesSection() {
  return (
    <section
      className="relative font-[poppins] py-10 overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${colors.light} 0%, ${colors.accent}20 100%)`,
      }}
    >
      {/* Header */}
      <div className="relative mx-auto px-6 text-center mb-16">
        <h2
          className="text-5xl md:text-6xl font-extrabold tracking-wide drop-shadow-lg"
          style={{
            color: colors.secondary,
            textShadow: `0 3px 8px rgba(0,119,182,0.3)`,
          }}
        >
          Our Premium <span style={{ color: colors.primary }}>RO Services</span>
        </h2>
        <p
          className="mt-5 text-gray-700 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed"
          style={{ fontWeight: 400 }}
        >
          At <span style={{ color: colors.primary, fontWeight: 600 }}>Misty RO Solution</span>,
          we provide expert RO installation, servicing, and purification upgrades — ensuring every drop you drink is pure, healthy, and safe.
        </p>
      </div>

      {/* Swiper Section */}
      <div className="relative max-w-7xl mx-auto px-6">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={3}
          autoplay={{ delay: 2800, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={true}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {services.map((service, index) => (
            <SwiperSlide key={index}>
              <Link to={`/services/${service.slug}`}>
                <div
                  className="relative rounded-2xl overflow-hidden group shadow-lg backdrop-blur-md bg-white/10"
                  style={{
                    border: `1px solid ${colors.accent}40`,
                    boxShadow: `0 10px 30px rgba(0,180,216,0.25)`,
                  }}
                >
                  {/* Image */}
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Aqua Overlay */}
                  <div
                    className="absolute inset-0 transition-all duration-500 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(180deg, transparent 40%, ${colors.secondary}A0 100%)`,
                    }}
                  ></div>

                  {/* Floating Number */}
                  <div
                    className="absolute top-6 left-6 font-cursive2 text-white text-7xl opacity-15"
                    style={{
                      textShadow: `0 0 10px ${colors.accent}`,
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-8 left-8 right-8">
                    <h3
                      className="text-2xl md:text-3xl font-bold drop-shadow-md"
                      style={{ color: colors.light }}
                    >
                      {service.title}
                    </h3>
                    <p
                      className="text-sm text-gray-100 mt-2 opacity-90"
                      style={{ fontWeight: 300 }}
                    >
                      Pure water solutions powered by advanced Misty RO technology.
                    </p>
                    <button
                      className="mt-4 px-6 py-2 rounded-full font-semibold transition-all cursor-pointer"
                      style={{
                        background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})`,
                        color: colors.light,
                        boxShadow: `0 0 20px rgba(0,180,216,0.4)`,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow =
                          "0 0 25px rgba(0,180,216,0.8)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow =
                          "0 0 20px rgba(0,180,216,0.4)";
                      }}
                    >
                      Explore More
                    </button>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Floating Aqua Glow Effects */}
      <style>
        {`
          @keyframes floatPulse {
            0%, 100% { transform: translateY(0) scale(1); opacity: 0.5; }
            50% { transform: translateY(-15px) scale(1.1); opacity: 1; }
          }
          .animate-glow {
            animation: floatPulse 6s infinite ease-in-out;
          }
        `}
      </style>

      <div
        className="absolute top-10 left-10 w-40 h-40 rounded-full blur-3xl animate-glow"
        style={{ background: `${colors.primary}30` }}
      ></div>
      <div
        className="absolute bottom-10 right-10 w-52 h-52 rounded-full blur-3xl animate-glow"
        style={{ background: `${colors.secondary}30` }}
      ></div>
    </section>
  );
}
