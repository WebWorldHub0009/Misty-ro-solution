// src/components/FooterMistyRO.jsx
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaHome,
  FaInfoCircle,
  FaClipboardList,
  FaImage,
  FaCogs,
  FaPhone,
  FaProductHunt,
  FaCertificate,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import VisitorCounter from "./VisitorCounter";
import Translator from "./Translator";
import footerBg from "../assets/home/ssbg.jpg"; 

const colors = {
  blue: "#003366", // Deep Water Blue
  aqua: "#00B4D8", // Aqua Accent
  white: "#FFFFFF",
  gray: "#E0E0E0",
};

const services = [
  { title: "RO Installation", slug: "ro-installation" },
  { title: "RO Servicing & Maintenance", slug: "ro-servicing" },
  { title: "RO Filter Replacement", slug: "ro-filter-replacement" },
  { title: "Annual Maintenance Contract (AMC)", slug: "ro-amc" },
  { title: "Water Quality Testing", slug: "water-testing" },
  { title: "RO System Upgrade", slug: "ro-upgrade" },
];

export default function FooterMistyRO() {
  return (
    <footer
      className="relative pt-10 pb-5 px-6 md:px-16 overflow-hidden text-black font-[Poppins]"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${footerBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" />

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
        {/* About Section */}
        <div className="flex flex-col space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-wide text-[#0077B6]">
            Misty RO Solution
          </h2>
          <p className="leading-relaxed text-black text-base mt-2">
            Delivering clean, safe, and pure water through advanced RO
            technology. Providing trusted installation, maintenance, and
            servicing across Greater Noida and nearby regions.
          </p>

          {/* Social Icons */}
          <div className="mt-4 flex space-x-4">
            {[
              ["https://www.instagram.com", FaInstagram],
              ["https://www.facebook.com", FaFacebookF],
              [
                "https://api.whatsapp.com/send/?phone=918368680404&text=Hello%20Misty%20RO%20Solution",
                FaWhatsapp,
              ],
            ].map(([url, Icon], i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#00B4D8]/10 hover:bg-[#00B4D8] text-[#0077B6] hover:text-white transition duration-300 shadow-md"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          {/* Email CTA */}
          <div className="mt-5">
            <a
              href="mailto:mistyrosolution@gmail.com"
              className="inline-flex items-center gap-2 bg-[#00B4D8] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#0096C7] transition duration-300 shadow-md"
            >
              <FaEnvelope /> Email Us
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-2xl font-semibold mb-4 text-[#0077B6]">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {[
              ["Home", "/", <FaHome />],
              ["About Us", "/about", <FaInfoCircle />],
              ["Products", "/products", <FaProductHunt />],
              ["Gallery", "/gallery", <FaImage />],
              ["Contact", "/contact", <FaPhone/>],    
               ["Certificates", "/certificates", <FaCertificate/>],      
              ["Privacy Policy", "/privacy-policy", <FaClipboardList />],
            ].map(([text, link, icon], i) => (
              <li key={i}>
                <Link
                  to={link}
                  className="flex items-center gap-2 text-black hover:text-[#0077B6] transition duration-300"
                >
                  {icon} {text}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4">
            <h4 className="text-xl font-semibold mb-2 text-[#0077B6]">Email</h4>
            <div className="space-y-1">
              <a
                href="mailto:Info@mistyrosolution.co.in"
                className="block text-black hover:text-[#0077B6] transition duration-300"
              >
                Info@mistyrosolution.co.in
              </a>
              <a
                href="mailto:mistyrosolution@gmail.com"
                className="block text-black hover:text-[#0077B6] transition duration-300"
              >
                mistyrosolution@gmail.com
              </a>
            </div>
           
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-2xl font-semibold mb-4 text-[#0077B6]">
            Our Services
          </h4>
          <ul className="space-y-3">
            {services.map(({ title, slug }, i) => (
              <li key={i} className="flex items-center gap-2">
                <FaCogs className="text-[#0077B6]" />
                <Link
                  to={`/services/${slug}`}
                  className="text-black hover:text-[#0077B6] transition duration-300"
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-2xl font-semibold mb-4 text-[#0077B6]">
            Contact Info
          </h4>
          <address className="not-italic leading-relaxed mb-4 text-black">
            Shop No. 6, Ground Floor, Tyagi Market, Sector 16B Road,
            <br />
            Near Ajnara Homes, 1st Bhangel, Greater Noida (West),
            <br />
            Ghaziabad, Uttar Pradesh – 201318
          </address>

          {["+91 8368680404"].map((num, i) => (
            <p
              key={i}
              className="text-sm mb-2 flex items-center gap-2 text-black"
            >
              <FaPhoneAlt className="text-[#0077B6]" />
              <a
                href={`tel:${num.replace(/\s/g, "")}`}
                className="hover:text-[#0077B6] transition duration-300"
              >
                {num}
              </a>
            </p>
          ))}

          <p className="mt-3 text-black/80 text-sm">
            <strong>Proprietor:</strong> Bhoopendra Singh
          </p>
          <p className="text-black/80 text-sm">
            <strong>UDYAM:</strong> UDYAM-UP-28-0131166
          </p>

          <div className="mt-4">
            <Translator />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-5 text-center text-sm border-t border-black pt-6 relative z-10 text-black space-y-2">
        <VisitorCounter />
        <p>
          © {new Date().getFullYear()} Misty RO Solution. All rights reserved.
        </p>
        <p>
          Designed by{" "}
          <a
            href="https://webworldhub.co.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#0077B6] hover:text-white transition duration-300"
          >
            Web World Hub
          </a>
        </p>
      </div>
    </footer>
  );
}
