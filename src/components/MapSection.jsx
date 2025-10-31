import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const colors = {
  primary: "#0077B6", // Deep Aqua
  secondary: "#00B4D8", // Bright Aqua
  light: "#CAF0F8", // Soft Aqua
  dark: "#03045E", // Navy tone
  white: "#FFFFFF",
  gray: "#E0E0E0",
};

const MapSection = () => {
  return (
    <section className="w-full relative bg-[#F8FCFF] py-20 flex flex-col lg:flex-row items-center justify-between gap-12 px-6 lg:px-20 overflow-hidden">
      {/* Left Info Panel */}
      <div className="w-full lg:w-1/2 flex flex-col gap-6 relative z-10">
        <h2
          className="text-5xl lg:text-6xl font-bold tracking-tight"
          style={{
            color: colors.primary,
            borderBottom: `5px solid ${colors.secondary}`,
            display: "inline-block",
            paddingBottom: "10px",
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          Visit Us
        </h2>

        <p
          className="text-lg lg:text-xl leading-relaxed"
          style={{
            color: "#333",
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          Experience pure water solutions with{" "}
          <span style={{ color: colors.primary, fontWeight: "700" }}>
            Misty RO Solution
          </span>
          . Visit our service center and discover how we redefine quality, trust,
          and technology in every drop.
        </p>

        
      </div>

      {/* Right Map Panel */}
      <div className="w-full lg:w-1/2 relative rounded-3xl overflow-hidden shadow-2xl h-96 lg:h-[500px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.6484117385003!2d77.45044301352235!3d28.61032256672864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef6d6b6a1a71%3A0x585c846bd9a32dd0!2sMisty%20ro%20solution-Aqua%20gard%20ro%20service%2C%20ro%20service%20centre%20in%20greater%20Noida!5e0!3m2!1sen!2sin!4v1761735503820!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="rounded-3xl"
        ></iframe>

        {/* Aqua gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#03045E]/50 via-transparent to-[#0077B6]/30 pointer-events-none rounded-3xl" />
      </div>

      {/* Soft background glow */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#00B4D8]/20 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#0077B6]/20 blur-3xl rounded-full"></div>
    </section>
  );
};

export default MapSection;
