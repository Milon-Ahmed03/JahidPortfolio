"use client";

import { motion } from "framer-motion";
import { Play, Video } from "lucide-react";
import Image from "next/image";
import React from "react";

const BannerPage = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen overflow-hidden"
    >
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 1.8,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="absolute inset-0"
      >
        <Image
          src="/assets/lucid-origin_Ultra_realistic_cozy_Japanese_bedroom_during_heavy_rain_at_night_large_glass_wal-0 (1).jpg"
          alt="Banner Image"
          fill
          priority
          className="object-cover brightness-[0.45]"
        />
      </motion.div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="max-w-[1200px] text-4xl sm:text-5xl lg:text-6xl font-oswald font-bold tracking-tighter"
        >
          <span className="text-brand-gradient">
            GROW YOUR AUDIENCE WITH
          </span>

          <br />

          <span className="text-white">
            PREMIUM AMBIENCE VIDEOS
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.25,
            duration: 0.9,
          }}
          className="mt-6 max-w-[700px] text-white/80 text-lg sm:text-xl lg:text-2xl leading-relaxed font-roboto"
        >
          We help creators and wellness brands with Done-For-You ambience
          and meditation videos that grow your audience and keep viewers
          coming back.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.45,
            duration: 0.8,
          }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-5"
        >
          {/* Work With Me */}
          <a href="#contact">
            <motion.button
              whileHover={{
                scale: 1.05,
                y: -2,
              }}
              whileTap={{ scale: 0.97 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
              className="group flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#8d1b01] to-[#f17a02] px-8 py-5 text-lg font-semibold text-white shadow-xl transition duration-300 hover:shadow-orange-500/20"
            >
              <Play
                size={22}
                className="transition duration-300 group-hover:translate-x-1"
              />

              WORK WITH ME
            </motion.button>
          </a>

          {/* See My Work */}
          <a href="#portfolio">
            <motion.button
              whileHover={{
                scale: 1.05,
                y: -2,
              }}
              whileTap={{ scale: 0.97 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
              className="group flex items-center justify-center gap-3 rounded-xl border border-[#f17a02] bg-black/20 backdrop-blur-md px-8 py-5 text-lg font-semibold text-[#f17a02] transition duration-300 hover:bg-[#f17a02] hover:text-white"
            >
              <Video
                size={22}
                className="transition duration-300 group-hover:rotate-6"
              />

              SEE MY WORK
            </motion.button>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default BannerPage;