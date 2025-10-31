import React from "react";
import mainImg from "../assets/home/temp.jpg"; // Replace with your Misty RO image
import clientImg from "../assets/home/temp.jpg"; // Replace with your testimonial image
import { FaTools, FaBolt, FaCity, FaSmileBeam } from "react-icons/fa";
import { motion } from "framer-motion";

const colors = {
  primary: "#00B4D8",      // Aqua Blue
  secondary: "#0077B6",    // Deep Ocean
  accent: "#90E0EF",       // Sky Cyan
  dark: "#1C1C1C",         // Charcoal Gray
  light: "#FFFFFF",        // Pure White
};

const stats = [
  {
    icon: <FaTools className="text-[#90E0EF] text-3xl" />,
    value: "3000+",
    label: "Water Systems Installed",
  },
  {
    icon: <FaBolt className="text-[#90E0EF] text-3xl" />,
    value: "500+",
    label: "Purification Units Serviced",
  },
  {
    icon: <FaCity className="text-[#90E0EF] text-3xl" />,
    value: "20+",
    label: "Cities Covered",
  },
  {
    icon: <FaSmileBeam className="text-[#90E0EF] text-3xl" />,
    value: "99%",
    label: "Customer Satisfaction",
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const StatsSection = () => {
  return (
    <section className="bg-gradient-to-br from-[#E0F7FA] via-[#FFFFFF] to-[#CAF0F8] py-10 px-6 md:px-12">
      <motion.div
        className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        {/* Left Content */}
        <div>
          <h2
            className="text-4xl md:text-5xl font-semibold mb-4 leading-tight"
            style={{ color: colors.secondary }}
          >
            Pure Water. Pure Living. Perfect Every Drop.
          </h2>
          <p
            className="mb-10 text-sm md:text-base leading-relaxed"
            style={{ color: "#4B5563" }}
          >
            At{" "}
            <span className="font-semibold" style={{ color: colors.primary }}>
              Misty RO Solution
            </span>
            , we specialize in advanced water purification and filtration systems
            designed for modern homes and businesses. From RO installation to
            long-term maintenance — we ensure crystal-clear, healthy water every
            time.
          </p>

          <div className="grid grid-cols-2 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                className="flex items-start gap-4 group transition-transform duration-300 hover:scale-105"
                whileHover={{ y: -4 }}
              >
                <div className="flex-shrink-0">{stat.icon}</div>
                <div>
                  <h3
                    className="text-2xl md:text-3xl font-semibold transition-colors duration-300"
                    style={{ color: colors.secondary }}
                  >
                    {stat.value}
                  </h3>
                  <p className="text-sm" style={{ color: "#4B5563" }}>
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Image + Testimonial */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <img
            src={mainImg}
            alt="Technician at Work"
            className="rounded-2xl w-full object-cover shadow-xl border border-[#E5E7EB] transition-transform duration-500 hover:scale-[1.015]"
          />

          {/* Testimonial Card */}
          <div
            className="absolute bottom-[-20px] left-6 rounded-xl shadow-lg p-4 w-[90%] max-w-xs transition-all duration-300"
            style={{
              backgroundColor: colors.light,
              borderLeft: `4px solid ${colors.primary}`,
            }}
          >
            <p className="text-sm italic mb-2" style={{ color: "#4B5563" }}>
              “Exceptional RO service and installation — the water tastes pure,
              and their team is super professional!”
            </p>
            <div className="flex items-center gap-2 mt-2">
              <img
                src={clientImg}
                alt="Client"
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="text-sm">
                <p className="font-semibold" style={{ color: colors.dark }}>
                  Bhoopendra Singh 
                </p>
                <p className="text-xs" style={{ color: "#6B7280" }}>
                  Owner
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default StatsSection;
