import React from "react";
import { motion } from "framer-motion";

const colors = {
  primary: "#0077B6", // Misty Blue
  accent: "#00B4D8",  // Aqua Accent
  textDark: "#1C1C1C",
  textLight: "#F8F9FA",
  bg: "#F4F9FB",
  white: "#FFFFFF",
};

const PrivacyPolicy = () => {
  return (
    <section
      className="py-16 px-6 sm:px-10 md:px-20 font-[Poppins] relative overflow-hidden"
      style={{ background: colors.bg }}
    >
      {/* Glow Backgrounds */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#00B4D8]/10 blur-3xl rounded-full -z-10"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#0077B6]/10 blur-3xl rounded-full -z-10"></div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-14"
      >
        <h1
          className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
          style={{ color: colors.primary, fontFamily: "'Playfair Display', serif" }}
        >
          Privacy Policy
        </h1>
        <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
          At <span className="font-semibold text-[#00B4D8]">Misty RO Solution</span>, 
          we value your privacy and are committed to protecting your personal information 
          with transparency, trust, and integrity.
        </p>
      </motion.div>

      {/* Policy Content */}
      <div className="max-w-5xl mx-auto space-y-10 text-gray-700 leading-relaxed text-justify">
        {/* 1 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-semibold text-[#0077B6] mb-3">
            1. Information We Collect
          </h2>
          <p>
            We collect information you voluntarily provide when contacting us, 
            making an inquiry, or purchasing our products. This may include your name, 
            email address, phone number, and service-related details. We also collect 
            limited data automatically through cookies to enhance your browsing experience 
            and website performance.
          </p>
        </motion.div>

        {/* 2 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2 className="text-2xl font-semibold text-[#0077B6] mb-3">
            2. How We Use Your Information
          </h2>
          <p>The data we collect helps us to:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Respond to product and service inquiries promptly.</li>
            <li>Provide order updates and service notifications.</li>
            <li>Enhance your website experience and personalize interactions.</li>
            <li>Maintain compliance with legal and regulatory obligations.</li>
          </ul>
        </motion.div>

        {/* 3 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-2xl font-semibold text-[#0077B6] mb-3">
            3. Data Protection & Security
          </h2>
          <p>
            Your personal information is stored securely using advanced encryption 
            and safety protocols to prevent unauthorized access, disclosure, or misuse. 
            Misty RO Solution continually upgrades its data protection systems to ensure 
            complete safety of your information.
          </p>
        </motion.div>

        {/* 4 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h2 className="text-2xl font-semibold text-[#0077B6] mb-3">
            4. Sharing of Information
          </h2>
          <p>
            We never sell, rent, or trade your personal information. Data may be shared 
            only with trusted service providers who assist us in operations such as logistics, 
            payment, and communication — always under strict confidentiality agreements.
          </p>
        </motion.div>

        {/* 5 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-2xl font-semibold text-[#0077B6] mb-3">
            5. Cookies & Tracking Technologies
          </h2>
          <p>
            Our website uses cookies to enhance functionality, analyze visitor behavior, 
            and optimize content. You can manage or disable cookies anytime via your 
            browser settings.
          </p>
        </motion.div>

        {/* 6 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h2 className="text-2xl font-semibold text-[#0077B6] mb-3">
            6. Your Rights
          </h2>
          <p>
            You have the right to access, modify, or delete your personal data. 
            To exercise these rights, please contact us at{" "}
            <span className="text-[#00B4D8] font-semibold">
              info@mistyrosolution.in
            </span>.
          </p>
        </motion.div>

        {/* 7 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2 className="text-2xl font-semibold text-[#0077B6] mb-3">
            7. Policy Updates
          </h2>
          <p>
            This Privacy Policy may be updated periodically to reflect new legal, 
            operational, or technological developments. Any modifications will be 
            published on this page with a revised “Last Updated” date.
          </p>
        </motion.div>

        {/* 8 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <h2 className="text-2xl font-semibold text-[#0077B6] mb-3">
            8. Contact Us
          </h2>
          <p>
            For any questions, feedback, or privacy-related concerns, please contact:
          </p>

          <div className="mt-5 bg-white rounded-2xl shadow-md p-6 border-l-4 border-[#00B4D8] hover:shadow-lg transition duration-300">
            <p className="font-semibold text-[#0077B6] text-xl">
              Misty RO Solution
            </p>
            <p className="text-gray-700 mt-2">
              Shop No. 6, Ground Floor, Tyagi Market, Sector 16B Road,<br />
              Near Ajnara Homes, 1st Bhangel, Greater Noida (West),<br />
              Ghaziabad, Uttar Pradesh – 201318
            </p>
            <p className="mt-3">
              <strong>Email:</strong> info@mistyrosolution.in
            </p>
            <p>
              <strong>Phone:</strong> +91 8368680404
            </p>
            <p className="mt-3">
              <strong>Proprietor:</strong> Bhoopendra Singh <br />
              <strong>UDYAM Registration:</strong> UDYAM-UP-28-0131166
            </p>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="text-center mt-16 text-gray-500 text-sm"
      >
        © {new Date().getFullYear()} Misty RO Solution. All Rights Reserved.
      </motion.div>
    </section>
  );
};

export default PrivacyPolicy;
