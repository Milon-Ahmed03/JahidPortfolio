"use client";

import {
  Home,
  Moon,
  Snowflake,
  Sparkles,
  BarChart3,
  ShoppingCart,
} from "lucide-react";

import { motion } from "framer-motion";
import React from "react";

const services = [
  {
    icon: <Home size={24} />,
    title: "AMBIENCE",
    description:
      "High-quality cozy scenes including cabins, rooms, cafés, luxury apartments, rustic cabins, and medieval settings — all designed with fireplaces for a calming vibe. Videos can be 1–12 hours long.",
  },

  {
    icon: <Moon size={24} />,
    title: "SLEEP",
    description:
      "Extended visuals designed to help viewers unwind, relax, and drift into restful sleep for hours at a time — perfect for deep, uninterrupted rest.",
  },

  {
    icon: <Snowflake size={24} />,
    title: "SEASONAL",
    description:
      "Ambience videos for every season: autumn, winter, snow, Halloween, Christmas, Thanksgiving, or any seasonal idea you have in mind. Videos can be 1–12 hours long.",
  },

  {
    icon: <Sparkles size={24} />,
    title: "CUSTOM",
    description:
      "Unique, themed ambience videos created exactly as you imagine. Whatever concept you have in mind, I can bring it to life in any length you need.",
  },

  {
    icon: <BarChart3 size={24} />,
    title: "AUDIENCE GROWTH",
    description:
      "Guidance on growing your channel effectively — learn strategies for scheduling uploads, optimizing video length, perfect timing, SEO, and all YouTube best practices to maximize growth.",
  },

  {
    icon: <ShoppingCart size={24} />,
    title: "MONETIZATION",
    description:
      "Build a passive income source with a faceless YouTube channel. I’ll help new creators set up and grow their channels to earn money while you sleep, travel, or relax — no experience required.",
  },
];

const ServicePage = () => {
  return (
    <div
      id="services"
      className="w-full bg-[#020408] py-20 px-4 flex justify-center overflow-hidden"
    >
      {/* Main Container */}
      <div className="w-full max-w-[1500px]">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="text-center mb-14"
        >
          <h1 className="text-4xl md:text-5xl font-oswald font-bold tracking-tight">
            <span className="text-white">
              MY{" "}
            </span>

            <span className="text-brand-gradient">
              SERVICES
            </span>
          </h1>
        </motion.div>

        {/* Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                delay: index * 0.1,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{
                scale: 1.02,
                y: -4,
              }}
              className="bg-[#221910] border border-[#3a210c] rounded-xl py-2 px-4 duration-300"
            >
              {/* Icon + Title */}
              <div className="flex items-center gap-4 mb-4">

                <motion.div
                  whileHover={{
                    rotate: 6,
                    scale: 1.08,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                  }}
                  className="bg-[#241307] p-2 rounded-xl text-[#ff7300]"
                >
                  {service.icon}
                </motion.div>

                <h2 className="text-xl font-semibold text-[#ff7b00] tracking-tight">
                  {service.title}
                </h2>
              </div>

              {/* Description */}
              <p className="text-white/30 text-xl leading-relaxed px-6">
                {service.description}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default ServicePage;