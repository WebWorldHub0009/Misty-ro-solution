// src/components/Testimonials.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { FaUserCircle, FaTint } from "react-icons/fa";
import { MdOutlineArrowBackIos, MdOutlineArrowForwardIos } from "react-icons/md";

import bgImage from "../assets/home/ssbg.jpg"; // 💧 Replace with your water-themed background

const testimonials = [
  {
    id: 1,
    text: "Misty RO Solution transformed the quality of our drinking water. Their prompt installation and excellent after-service made the entire process smooth and satisfying.",
    name: "Anil Kumar",
    role: "Homeowner, Dehradun",
    icon: <FaUserCircle className="text-4xl text-[#003366]" />,
    company: <FaTint className="text-2xl text-[#00B4D8]" />,
  },
  {
    id: 2,
    text: "We’ve been using Misty RO’s purification system for months, and the water quality is outstanding. Their team’s professionalism and quick response are highly appreciated.",
    name: "Ritu Sharma",
    role: "Business Owner, Haridwar",
    icon: <FaUserCircle className="text-4xl text-[#003366]" />,
    company: <FaTint className="text-2xl text-[#00B4D8]" />,
  },
  {
    id: 3,
    text: "The service from Misty RO Solution is reliable and affordable. Their staff is knowledgeable, courteous, and genuinely cares about customer satisfaction.",
    name: "Mohit Verma",
    role: "Hotel Manager, Rishikesh",
    icon: <FaUserCircle className="text-4xl text-[#003366]" />,
    company: <FaTint className="text-2xl text-[#00B4D8]" />,
  },
  {
    id: 4,
    text: "From installation to maintenance, Misty RO Solution exceeded expectations. The team provided detailed guidance and ensured crystal-clear, safe water at every step.",
    name: "Priya Singh",
    role: "Resident, Mussoorie",
    icon: <FaUserCircle className="text-4xl text-[#003366]" />,
    company: <FaTint className="text-2xl text-[#00B4D8]" />,
  },
  {
    id: 5,
    text: "We’ve recommended Misty RO to multiple clients because of their exceptional water purification solutions and trustworthy support team.",
    name: "Rahul Mehta",
    role: "Property Consultant, Dehradun",
    icon: <FaUserCircle className="text-4xl text-[#003366]" />,
    company: <FaTint className="text-2xl text-[#00B4D8]" />,
  },
];

export default function Testimonials() {
  return (
    <section
      className="relative w-full py-10 px-6 md:px-12 lg:px-20 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#ffffffd8] backdrop-blur-[2px]"></div>

      <div className="relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h4 className="text-sm tracking-widest text-[#00B4D8] font-semibold uppercase">
            Testimonials
          </h4>
          <h2 className="text-3xl md:text-5xl font-bold text-[#003366] mt-2">
            What Our <span className="text-[#00B4D8]">Customers</span> Say
          </h2>
          <p className="mt-3 text-[#003366] text-base md:text-lg max-w-2xl mx-auto">
            Here’s what our satisfied customers have to say about the Misty RO
            experience — purity, reliability, and service you can trust.
          </p>
        </div>

        {/* Swiper Carousel */}
        <div className="relative py-5">
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: ".testimonial-prev",
              nextEl: ".testimonial-next",
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            speed={1000}
            loop={true}
            className="pb-10"
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="bg-[#FFFFFF] h-[300px] flex flex-col justify-between rounded-3xl shadow-lg p-8 transition-transform duration-500 hover:scale-[1.03] border border-[#e0f7fa]">
                  {/* Top */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">{item.icon}</div>
                    <div>{item.company}</div>
                  </div>

                  {/* Quote */}
                  <p className="text-lg text-[#003366] font-medium leading-relaxed italic flex-1">
                    “{item.text}”
                  </p>

                  {/* Footer */}
                  <div className="mt-6">
                    <h4 className="text-md font-bold text-[#00B4D8]">
                      {item.name}
                    </h4>
                    <p className="text-sm text-[#003366]">{item.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Arrows */}
          <div className="absolute -top-12 right-0 flex gap-4">
            <button className="testimonial-prev w-10 h-10 flex items-center justify-center rounded-full bg-[#003366] text-white hover:bg-[#00B4D8] transition">
              <MdOutlineArrowBackIos />
            </button>
            <button className="testimonial-next w-10 h-10 flex items-center justify-center rounded-full bg-[#003366] text-white hover:bg-[#00B4D8] transition">
              <MdOutlineArrowForwardIos />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
