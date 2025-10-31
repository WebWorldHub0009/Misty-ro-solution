import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import ContactHero from "../components/ContactHero";
import MapSection from "../components/MapSection";

const services = [
  { title: "RO Installation" },
  { title: "RO Servicing & Maintenance" },
  { title: "RO Filter Replacement" },
  { title: "Annual Maintenance Contract (AMC)" },
  { title: "Water Quality Testing" },
  { title: "RO System Upgrade" },
];

const colors = {
  primary: "#0077B6", // deep aqua
  secondary: "#00B4D8", // bright aqua
  light: "#CAF0F8", // soft aqua
  dark: "#03045E", // navy dark
  white: "#FFFFFF",
  gray: "#E0E0E0",
};

const Contact = () => {
  return (
    <>
      <ContactHero />

      <section className="w-full min-h-screen flex flex-col lg:flex-row bg-[#F8FCFF] text-[#1C1C1C] relative overflow-hidden">
        {/* Left Info Section */}
        <div className="w-full lg:w-1/2 px-10 py-16 flex flex-col justify-center relative z-10">
          <h2
            className="text-5xl font-bold mb-6 pb-3 inline-block border-b-4"
            style={{
              borderColor: colors.secondary,
              color: colors.primary,
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            Get in Touch
          </h2>

          <p
            className="text-lg mb-8 leading-relaxed max-w-lg"
            style={{ color: "#333", fontFamily: "'Nunito', sans-serif" }}
          >
            At{" "}
            <span style={{ color: colors.primary, fontWeight: "700" }}>
              Misty RO Solution
            </span>
            , we provide clean, pure, and healthy water solutions for homes and
            businesses. Our team is dedicated to offering top-quality RO
            systems, expert servicing, and complete satisfaction.
          </p>

          {/* Contact Details */}
          <div className="space-y-6 text-base">
            <div className="flex items-start gap-3">
              <FaPhoneAlt size={22} style={{ color: colors.secondary }} />
              <p className="text-[#333] font-medium">+91 8368680404</p>
            </div>

            <div className="flex items-start gap-3">
              <FaEnvelope size={22} style={{ color: colors.secondary }} />
              <div>
                <p>Mistyrosolution@gmail.com</p>
                <p>Info@mistyrosolution.co.in</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FaMapMarkerAlt size={22} style={{ color: colors.secondary }} />
              <p className="leading-relaxed max-w-md">
                Shop No 6, Ground Floor, Tyagi Market, Sector 16B Road,
                <br /> Near Ajnara Homes, 1st Bhangel, Greater Noida,
                <br /> Ghaziabad, Uttar Pradesh 201318
              </p>
            </div>

            <p className="pt-2 font-semibold text-[#555]">
              <span className="text-[#00B4D8]">UDYAM-UP-28-0131166</span>
            </p>
          </div>

          {/* Social Media */}
          <div className="mt-10 flex space-x-5 text-2xl">
            {[FaLinkedinIn, FaInstagram, FaFacebookF, FaYoutube].map(
              (Icon, i) => (
                <Icon
                  key={i}
                  className="hover:scale-110 transition transform duration-300 cursor-pointer"
                  style={{ color: colors.primary }}
                />
              )
            )}
          </div>
        </div>

        {/* Right Form Section */}
        <div className="w-full lg:w-1/2 relative flex items-center justify-center bg-gradient-to-br from-[#00B4D8] to-[#0077B6] overflow-hidden">
          {/* Glassy Layer */}
          <div className="absolute inset-0 bg-white/10 backdrop-blur-md" />

          <form
            action="https://formsubmit.co/mistyrosolution@gmail.com"
            method="POST"
            className="relative z-10 w-full max-w-lg px-8 py-12 text-white"
          >
            <h3
              className="text-3xl font-bold mb-8 border-b-2 inline-block pb-2"
              style={{
                borderColor: colors.light,
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              Send Us a Message
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="bg-transparent border-b border-white/50 placeholder-white/70 py-3 focus:border-[#CAF0F8] outline-none transition-all"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="bg-transparent border-b border-white/50 placeholder-white/70 py-3 focus:border-[#CAF0F8] outline-none transition-all"
              />
              <input
                type="text"
                name="mobile"
                placeholder="Mobile Number"
                required
                className="bg-transparent border-b border-white/50 placeholder-white/70 py-3 focus:border-[#CAF0F8] outline-none transition-all"
              />
              <input
                type="text"
                name="address"
                placeholder="Your Address"
                required
                className="bg-transparent border-b border-white/50 placeholder-white/70 py-3 focus:border-[#CAF0F8] outline-none transition-all"
              />

              <select
                name="service"
                required
                className="bg-transparent border-b border-white/50 text-white py-3 focus:border-[#CAF0F8] outline-none transition-all"
              >
                <option value="" disabled selected className="text-gray-400">
                  Select Service
                </option>
                {services.map((s, i) => (
                  <option key={i} value={s.title} className="text-black">
                    {s.title}
                  </option>
                ))}
              </select>

              <textarea
                name="message"
                placeholder="Your Message"
                required
                rows={4}
                className="col-span-full bg-transparent border-b border-white/50 placeholder-white/70 py-3 focus:border-[#CAF0F8] outline-none transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 cursor-pointer font-semibold rounded-full transition duration-300 shadow-lg hover:scale-105 hover:bg-[#CAF0F8] hover:text-[#03045E]"
              style={{
                backgroundColor: colors.light,
                color: colors.dark,
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              Send Message
            </button>

            <input type="hidden" name="_captcha" value="false" />
            <input
              type="hidden"
              name="_next"
              value="https://www.mistyrosolution.co.in/"
            />
          </form>
        </div>
      </section>
      <MapSection/>
    </>
  );
};

export default Contact;
