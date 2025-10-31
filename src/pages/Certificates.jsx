// src/pages/CertificatePage.jsx
import React, { useState } from "react";
import { FaEye, FaDownload, FaTimes, FaShieldAlt, FaCheckCircle } from "react-icons/fa";
import { HiDocumentText } from "react-icons/hi2";
import { motion } from "framer-motion";
import CertificateHero from "../components/Certificate";
import udyam from "../assets/udyam.pdf"

const colors = {
  deepBlue: "#002D62",
  aqua: "#00B4D8",
  cyan: "#48CAE4",
  light: "#CAF0F8",
  white: "#FFFFFF",
  softGray: "#F8FAFC",
};

// 🧾 Certificate Data
const certificates = [
  {
    id: 1,
    name: "Udyam Registration Certificate",
    description:
      "Misty RO Solution is proudly registered under the MSME Udyam initiative. This certification reflects our commitment to transparency, innovation, and sustainability. It validates our dedication to providing safe, pure, and technologically advanced water purification systems that meet government-approved quality standards.",
    file: udyam, // Add your actual certificate file path here
    tag: "Govt Approved",
  },
];

const CertificatePage = () => {
  const [previewFile, setPreviewFile] = useState(null);

  return (
    <>
   <CertificateHero/>

      {/* Certificates Section */}
      <section
        className="relative w-full py-16 px-6 md:px-12 lg:px-20"
        style={{
          background: `linear-gradient(to bottom, ${colors.softGray}, ${colors.light})`,
          color: colors.deepBlue,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto text-center"
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{
              color: colors.deepBlue,
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B4D8] via-[#48CAE4] to-[#90E0EF] animate-textShine">Certification</span>
          </h2>

          <p
            className="max-w-3xl mx-auto text-base sm:text-lg leading-relaxed mb-16"
            style={{
              color: "#4A5568",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            At <span className="text-[#00B4D8] font-semibold">Misty RO Solution</span>, our{" "}
            <span className="text-[#48CAE4] font-semibold">Udyam Certification</span> reflects our authenticity,
            ethical business practices, and continuous innovation. It stands as a symbol of{" "}
            <span className="text-[#00B4D8] font-semibold">trust, transparency</span>, and{" "}
            <span className="text-[#48CAE4] font-semibold">purity in every drop</span>.
          </p>
        </motion.div>

        {/* Certificate Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="max-w-4xl mx-auto"
        >
          {certificates.map(({ id, name, description, file, tag }) => (
            <motion.div
              key={id}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="relative bg-white/90 backdrop-blur-lg border border-[#e0f7fa] rounded-3xl shadow-xl hover:shadow-2xl p-8 text-left overflow-hidden"
            >
              {/* Aqua Gradient Top Bar */}
              <div
                className="absolute top-0 left-0 w-full h-2 rounded-t-3xl"
                style={{
                  background: `linear-gradient(90deg, ${colors.aqua}, ${colors.cyan})`,
                }}
              ></div>

              {/* Tag */}
              <div
                className="absolute top-5 right-5 text-xs font-semibold px-4 py-1 rounded-full shadow"
                style={{
                  background: `linear-gradient(90deg, ${colors.aqua}, ${colors.cyan})`,
                  color: colors.white,
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                {tag}
              </div>

              {/* Header */}
              <div className="flex items-center gap-4 mb-5">
                <HiDocumentText
                  className="text-5xl drop-shadow-lg"
                  style={{ color: colors.aqua }}
                />
                <h3
                  className="text-2xl font-bold"
                  style={{ color: colors.deepBlue }}
                >
                  {name}
                </h3>
              </div>

              {/* Description */}
              <p
                className="text-base leading-relaxed mb-8"
                style={{
                  color: "#444",
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                {description}
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setPreviewFile(file)}
                  className="flex-1 py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2 transition-all duration-300"
                  style={{
                    background: `linear-gradient(90deg, ${colors.aqua}, ${colors.cyan})`,
                    boxShadow: `0 0 20px ${colors.aqua}50`,
                    fontFamily: "'Poppins', sans-serif",
                  }}
                >
                  <FaEye />
                  View Certificate
                </button>

                <a
                  href={file}
                  download
                  className="flex-1 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 border transition-all duration-300"
                  style={{
                    borderColor: colors.aqua,
                    color: colors.aqua,
                    fontFamily: "'Poppins', sans-serif",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = colors.aqua;
                    e.currentTarget.style.color = "#fff";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.color = colors.aqua;
                  }}
                >
                  <FaDownload />
                  Download
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Trust Section */}
      <section
        className="relative text-center text-white py-20 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${colors.aqua}, ${colors.cyan})`,
        }}
      >
        {/* Soft Overlay Glint */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>

        <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10">
          {[
            {
              icon: <FaShieldAlt />,
              title: "Government Approved",
              text: "Our certification guarantees full compliance with official quality and safety standards.",
            },
            {
              icon: <FaCheckCircle />,
              title: "Verified Authenticity",
              text: "Each document represents our promise of genuine, high-performance water purification.",
            },
            {
              icon: <FaEye />,
              title: "Transparent Process",
              text: "We maintain complete transparency across every stage — from manufacturing to service.",
            },
          ].map(({ icon, title, text }, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.3 }}
              className="px-6"
            >
              <div className="text-5xl mb-4" style={{ color: colors.white }}>
                {icon}
              </div>
              <h3 className="text-2xl font-semibold mb-3" style={{ color: colors.light }}>
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-[#E0F7FA]">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Modal Preview */}
      {previewFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-6">
          <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden">
            <button
              onClick={() => setPreviewFile(null)}
              className="absolute top-3 right-3 bg-red-600 text-white rounded-full p-2 shadow hover:bg-red-700 transition"
            >
              <FaTimes />
            </button>
            <iframe
              src={previewFile}
              title="Certificate Preview"
              className="w-full h-[80vh] border-0 rounded-b-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default CertificatePage;
