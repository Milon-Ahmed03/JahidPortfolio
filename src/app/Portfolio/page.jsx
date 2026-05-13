"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const videoCategories = {
  FEATURED: [
    "/assets/videos/video1/3649161423-preview - Copy.mp4",
    "/assets/videos/video1/3672534563-preview.mp4",
    "/assets/videos/video1/3674004103-preview - Copy.mp4",
    "/assets/videos/video1/3674004331-preview - Copy.mp4",
  ],

  RAIN: [
    "/assets/videos/video2/3644406651-preview.mp4",
    "/assets/videos/video2/3670384447-preview.mp4",
    "/assets/videos/video2/3684839821-preview.mp4",
    "/assets/videos/video2/3684840321-preview.mp4",
  ],

  SEASONAL: [
    "/assets/videos/video3/1108435841-preview.mp4",
    "/assets/videos/video3/1110350781-preview.mp4",
    "/assets/videos/video3/3638589989-preview.mp4",
    "/assets/videos/video3/3665667673-preview.mp4",
  ],

  NATURE: [
    "/assets/videos/video4/1107888245-preview.mp4",
    "/assets/videos/video4/3635171517-preview.mp4",
    "/assets/videos/video4/3635479005-preview.mp4",
    "/assets/videos/video4/3675966455-preview.mp4",
  ],
};

const categories = Object.keys(videoCategories);

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("FEATURED");

  return (
    <div
      id="portfolio"
      className="min-h-screen bg-[#020408] p-5 overflow-hidden"
    >
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.9,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="text-5xl font-bold uppercase font-oswald text-white text-center py-10"
      >
        My{" "}
        <span className="text-brand-gradient">
          Portfolio
        </span>
      </motion.h1>

      {/* Category Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          delay: 0.15,
          duration: 0.8,
        }}
        className="flex justify-center gap-3 mb-5 rounded-2xl flex-wrap"
      >
        {categories.map((category, index) => (
          <motion.button
            key={category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: index * 0.08,
              duration: 0.5,
            }}
            whileHover={{
              scale: 1.06,
              y: -2,
            }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setActiveCategory(category)}
            className={`px-5 py-2 rounded-xl font-semibold transition duration-300 border
            
              ${
                activeCategory === category
                  ? "bg-orange-500 border-orange-500 text-white"
                  : "bg-[#1a1a1a] border-[#2a2a2a] text-white hover:bg-[#2a2a2a]"
              }
            `}
          >
            {category}
          </motion.button>
        ))}
      </motion.div>

      {/* Video Grid */}
      <div className="max-w-[1500px] mx-auto">
        
        <AnimatePresence mode="wait">

          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{
              duration: 0.5,
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-items-center"
          >
            {videoCategories[activeCategory].map((video, index) => (

              <motion.div
                key={`${activeCategory}-${index}`}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.55,
                }}
                whileHover={{
                  scale: 1.02,
                  y: -4,
                }}
                className="overflow-hidden rounded-2xl"
              >
                <video
                  className="w-[800px] h-[450px] object-cover rounded-2xl opacity-70 hover:opacity-100 duration-300"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                >
                  <source
                    src={video}
                    type="video/mp4"
                  />
                </video>
              </motion.div>
            ))}
          </motion.div>

        </AnimatePresence>

      </div>
    </div>
  );
};

export default Portfolio;