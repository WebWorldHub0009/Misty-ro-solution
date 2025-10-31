import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTools, FaTint, FaHandshake, FaPlus } from "react-icons/fa";

const colors = {
  primary: "#00B4D8",
  secondary: "#0077B6",
  accent: "#90E0EF",
  dark: "#1C1C1C",
  white: "#FFFFFF",
};

const faqCategories = {
  "RO Installation": {
    icon: <FaTools className="text-2xl" style={{ color: colors.accent }} />,
    faqs: [
      {
        question: "Do you provide on-site RO installation?",
        answer:
          "Yes, our trained technicians provide on-site installation ensuring proper fitting, pressure balancing, and leakage testing.",
      },
      {
        question: "How long does installation take?",
        answer:
          "A standard domestic RO installation takes about 30–45 minutes depending on the setup and water line connection.",
      },
      {
        question: "Do you use branded filters and parts?",
        answer:
          "Absolutely! We use 100% genuine Misty RO-approved filters and certified components for long-lasting performance.",
      },
    ],
  },
  "Maintenance & Repair": {
    icon: <FaTint className="text-2xl" style={{ color: colors.accent }} />,
    faqs: [
      {
        question: "How often should RO servicing be done?",
        answer:
          "We recommend servicing every 6–9 months to maintain optimal water purity and flow efficiency.",
      },
      {
        question: "Do you offer emergency repair services?",
        answer:
          "Yes, our team is available for same-day or next-day emergency repairs across the city.",
      },
      {
        question: "Can I replace filters myself?",
        answer:
          "Though possible, we recommend professional replacement to ensure the membrane and flow regulators are properly calibrated.",
      },
    ],
  },
  "Plans & Support": {
    icon: <FaHandshake className="text-2xl" style={{ color: colors.accent }} />,
    faqs: [
      {
        question: "Do you offer yearly AMC (Annual Maintenance Contracts)?",
        answer:
          "Yes, we offer flexible AMC packages including filter replacement, tank cleaning, and performance checks.",
      },
      {
        question: "What payment methods are accepted?",
        answer:
          "We accept UPI, cash, online transfers, and card payments for all services.",
      },
      {
        question: "How can I contact Misty RO Support?",
        answer:
          "You can reach us via phone, WhatsApp, or through our contact form — we’re always ready to assist you!",
      },
    ],
  },
};

export default function FAQMistyRO() {
  const [activeTab, setActiveTab] = useState("RO Installation");
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section
      className="relative w-full py-8 px-6 md:px-12 font-[Poppins] overflow-hidden"
      style={{ backgroundColor: colors.white }}
    >
      {/* Background Glow Elements */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#00B4D820] blur-3xl rounded-full animate-pulse" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#90E0EF20] blur-3xl rounded-full animate-pulse" />

      {/* Section Title */}
      <div className="relative text-center mb-7 z-10">
        <h2 className="text-4xl md:text-5xl font-semibold text-[#0077B6] drop-shadow-lg">
          Frequently Asked <span className="text-[#00B4D8]">Questions</span>
        </h2>
        <p className="max-w-2xl mx-auto mt-4 text-lg md:text-xl text-gray-700">
          Learn more about{" "}
          <span className="font-semibold text-[#0077B6]">Misty RO Solution</span> — 
          your trusted partner in pure, safe, and refreshing water.
        </p>
      </div>

      {/* FAQ Container */}
      <div className="relative z-10 flex flex-col md:flex-row max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-xl bg-white/95 backdrop-blur-lg border border-[#90E0EF]/30">
        {/* Sidebar Tabs */}
        <div className="md:w-1/3 bg-[#F9FAFB] p-6 flex flex-col gap-4 border-r border-[#90E0EF]/30">
          {Object.entries(faqCategories).map(([category, data], idx) => (
            <motion.button
              key={idx}
              onClick={() => {
                setActiveTab(category);
                setOpenIndex(null);
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`w-full text-left px-5 py-3 rounded-xl flex items-center gap-3 text-base font-semibold transition-all duration-300 ${
                activeTab === category
                  ? "bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white shadow-lg"
                  : "bg-white text-[#1C1C1C] hover:bg-[#f0f9ff]"
              }`}
            >
              {data.icon}
              <span>{category}</span>
            </motion.button>
          ))}
        </div>

        {/* Questions Area */}
        <div className="md:w-2/3 p-8 bg-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
            >
              {faqCategories[activeTab].faqs.map((faq, index) => (
                <div key={index} className="border-b border-[#E0E0E0] py-4">
                  <button
                    onClick={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                    className="w-full flex justify-between items-center text-left px-3 py-2 rounded-md hover:bg-[#f9fcff] transition-all"
                  >
                    <span className="text-lg md:text-xl font-medium text-[#1C1C1C]">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: openIndex === index ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-lg font-bold text-[#00B4D8]"
                    >
                      <FaPlus />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {openIndex === index && (
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.3 }}
                        className="text-base mt-3 leading-relaxed px-3 text-gray-700"
                      >
                        {faq.answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
