import React, { useState, useRef, useEffect } from "react";
import {
  FaBars,
  FaTimes,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaHome,
  FaInfoCircle,
  FaCogs,
  FaImages,
  FaPhoneAlt,
  FaWhatsapp,
  FaChevronDown,
  FaProductHunt,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/mistylogo.png"

// 💧 Misty RO Solution Color Palette
const colors = {
  primary: "#00B4D8", // Aqua Blue
  secondary: "#0077B6", // Deep Ocean
  accent: "#90E0EF", // Sky Cyan
  dark: "#1C1C1C", // Charcoal Gray
  light: "#FFFFFF", // White
};

// 🧩 Services Dropdown Data
const services = [
  { title: "RO Installation", slug: "ro-installation" },
  { title: "RO Servicing & Maintenance", slug: "ro-servicing" },
  { title: "RO Filter Replacement", slug: "ro-filter-replacement" },
  { title: "Annual Maintenance Contract (AMC)", slug: "ro-amc" },
  { title: "Water Quality Testing", slug: "water-testing" },
  { title: "RO System Upgrade", slug: "ro-upgrade" },
];

const navItems = [
  { name: "Home", path: "/", icon: <FaHome /> },
  { name: "About", path: "/about", icon: <FaInfoCircle /> },
   { name: "Products",path: "/products",  icon: <FaProductHunt />},
  { name: "Services",  icon: <FaCogs />, hasDropdown: true },
  { name: "Gallery", path: "/gallery", icon: <FaImages /> },
  { name: "Contact", path: "/contact", icon: <FaPhoneAlt /> },
];

const socialLinks = {
  facebook: "https://facebook.com/",
  instagram: "https://instagram.com/",
  linkedin: "https://linkedin.com/",
};

const ModernNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(false);
  const { pathname } = useLocation();
  const panelRef = useRef(null);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  const navLinkStyle = (path) => ({
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "6px 14px",
    color: pathname === path ? colors.primary : colors.dark,
    fontWeight: pathname === path ? "600" : "400",
    fontFamily: "'Poppins', sans-serif",
    position: "relative",
    transition: "all 0.3s ease",
  });

  return (
    <>
      {/* Top Contact Bar */}
      <div
        className="hidden md:block"
        style={{
          background: colors.secondary,
          color: colors.light,
          fontSize: "14px",
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
          {/* Left: Email & Phone */}
          <div className="flex items-center gap-6">
            <p className="flex items-center gap-2">
              <MdEmail color={colors.accent} />
              <a
                href="mailto:Mistyrosolution@gmail.com"
                className="hover:text-accent transition"
              >
                Mistyrosolution@gmail.com
              </a>
            </p>
            <p className="flex items-center gap-2">
              <FaPhoneAlt color={colors.accent} />
              <a
                href="tel:+918368680404"
                className="hover:text-accent transition"
              >
                +91 8368680404
              </a>
            </p>
          </div>

          {/* Right: UDYAM Number */}
          <div className="text-sm font-semibold tracking-wide">
            UDYAM-UP-28-0131166
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        style={{
          backgroundColor: colors.light,
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
        className="w-full backdrop-blur-md bg-opacity-95"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 md:px-10 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
           <img src={logo} alt=""  className="h-14 w-full"/>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex gap-2 text-sm uppercase tracking-wide relative">
            {navItems.map((item) => (
              <li
                key={item.path}
                className="relative group"
                onMouseEnter={() =>
                  item.hasDropdown && setIsDropdownOpen(true)
                }
                onMouseLeave={() =>
                  item.hasDropdown && setIsDropdownOpen(false)
                }
              >
                <Link to={item.path} style={navLinkStyle(item.path)}>
                  {item.icon}
                  {item.name}
                  {item.hasDropdown && (
                    <FaChevronDown
                      className="ml-1 transition-transform"
                      style={{
                        transform: isDropdownOpen ? "rotate(180deg)" : "none",
                      }}
                    />
                  )}
                </Link>

                {/* Dropdown Menu */}
                {item.hasDropdown && isDropdownOpen && (
                  <ul
                    className="absolute left-0 mt-2 w-64 bg-white shadow-2xl rounded-xl border border-gray-100 overflow-hidden animate-fadeIn"
                    style={{
                      animation: "fadeIn 0.3s ease forwards",
                    }}
                  >
                    {services.map((service) => (
                      <li key={service.slug}>
                        <Link
                          to={`/services/${service.slug}`}
                          className="block px-5 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-[#00B4D8] hover:to-[#0077B6] hover:text-white transition-all font-medium"
                        >
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop Social Icons */}
          <div className="hidden md:flex items-center gap-1">
            {Object.entries(socialLinks).map(([k, url]) => {
              const Icon =
                k === "facebook"
                  ? FaFacebookF
                  : k === "instagram"
                  ? FaInstagram
                  : FaLinkedinIn;
              return (
                <a
                  key={k}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "50%",
                    background: colors.light,
                    color: colors.primary,
                    border: `1px solid ${colors.primary}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.3s ease",
                  }}
                  className="hover:scale-110 hover:shadow-md"
                >
                  <Icon size={14} />
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden text-2xl " >
            <FaBars onClick={toggleMenu} className="cursor-pointer" />
          </div>
        </div>

     {isMenuOpen && (
  <div className="fixed inset-0 z-[999] bg-white flex justify-end">
    {/* Sidebar Panel */}
    <div
      ref={panelRef}
      className="h-full px-6  py-5 flex flex-col w-[75vw] bg-red-400 max-w-sm shadow-2xl border-l-4 border-[#00B4D8]"
     
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
           <img src={logo} alt=""  className="h-14 w-full"/>
          </Link>
        <FaTimes
          onClick={toggleMenu}
          style={{ color: colors.dark }}
          className="text-xl cursor-pointer"
        />
      </div>

      <hr className="my-4 border-gray-200" />

      {/* Nav Links */}
      <nav className="flex flex-col gap-2 text-base">
        {navItems.map((item) => (
          <div key={item.path}>
            <Link
              to={item.path}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: pathname === item.path ? colors.primary : colors.dark,
                fontWeight: pathname === item.path ? "600" : "400",
                fontFamily: "'Poppins', sans-serif",
              }}
              onClick={
                item.hasDropdown
                  ? () => setActiveDropdown(!activeDropdown)
                  : toggleMenu
              }
            >
              {item.icon}
              {item.name}
              {item.hasDropdown && (
                <FaChevronDown
                  className={`ml-auto transition-transform ${
                    activeDropdown ? "rotate-180" : ""
                  }`}
                />
              )}
            </Link>

            {/* Mobile Dropdown */}
            {item.hasDropdown && activeDropdown && (
              <div className="ml-6 mt-2 flex flex-col gap-2">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="text-gray-700 hover:text-[#00B4D8] text-sm font-medium transition-all"
                    onClick={toggleMenu}
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* WhatsApp CTA */}
      <div className="mt-6">
        <a
          href="https://wa.me/+918368680404"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            background: "#25D366",
            color: colors.light,
            fontWeight: "600",
            borderRadius: "9999px",
            padding: "10px",
            width: "100%",
          }}
          className="hover:scale-105 transition-transform"
        >
          <FaWhatsapp /> WhatsApp Us
        </a>
      </div>

      {/* Footer */}
      <div className="mt-auto pt-6 border-t border-gray-200 text-sm">
        <p className="flex items-center gap-2">
          <MdEmail color={colors.primary} />
          Mistyrosolution@gmail.com
        </p>
        <p className="flex items-center gap-2 mt-1">
          <FaPhoneAlt color={colors.primary} /> +91 8368680404
        </p>
        <p className="mt-1 text-gray-500 font-medium">
          UDYAM-UP-28-0131166
        </p>
      </div>
    </div>

    {/* Overlay */}
    <div
      className="flex-1"
      style={{
        background: "rgba(0,0,0,0.45)",
        backdropFilter: "blur(6px)",
      }}
      onClick={() => setIsMenuOpen(false)}
    />
  </div>
)}

      </nav>
    </>
  );
};

export default ModernNavbar;
