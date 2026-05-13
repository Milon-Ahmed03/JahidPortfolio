"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Play, Video } from "lucide-react";
import Image from "next/image";
import React from "react";

const AboutPage = () => {
  return (
    <div
      id="about"
      className="w-full bg-[#020408] px-4 py-16 flex justify-center overflow-hidden"
    >
      {/* Main Container */}
      <div className="w-full max-w-[1500px] flex flex-col lg:flex-row gap-10">

        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="w-full lg:w-1/2 flex justify-center"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
          >
            <Image
              src="/assets/jahid_hasan.webp"
              alt="Jahid Hasan"
              width={720}
              height={300}
              className="rounded-3xl w-full max-w-[750px] h-auto object-cover"
            />
          </motion.div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="w-full lg:w-1/2"
        >
          {/* Text */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.1,
                duration: 0.8,
              }}
              className="text-4xl md:text-5xl lg:text-5xl text-white font-oswald tracking-tight"
            >
              HI, I'M{" "}

              <span className="text-brand-gradient">
                JAHID
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.25,
                duration: 0.8,
              }}
              className="text-lg md:text-[20px] font-semibold text-white/60 mt-6 leading-relaxed"
            >
              I'm Jahid, the creator behind Jahid Visuals. I specialize in
              ambience and relaxation content, crafting long-form visuals
              featuring rain, fire, snow, autumn forests, Christmas and
              Halloween moods, natural scenes like rivers and beaches,
              and cozy fireplace settings. I help YouTube creators and
              businesses grow their audience through high-quality,
              premium, and exclusive videos.
            </motion.p>
          </div>

          {/* Stats Box */}
          <div className="text-white grid grid-cols-1 sm:grid-cols-2 gap-6 py-10">

            {/* Box 1 */}
            <motion.div
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.7 }}
              whileHover={{
                scale: 1.05,
                y: -3,
              }}
              className="border border-[#442d16f5] rounded-2xl py-10 bg-[#291b0ef5] duration-300 text-center"
            >
              <h1 className="text-2xl font-bold text-[#ff8205f5] font-oswald">
                1200+
              </h1>

              <h2 className="text-2xl font-bold mt-2">
                Happy Clients
              </h2>
            </motion.div>

            {/* Box 2 */}
            <motion.div
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.7 }}
              whileHover={{
                scale: 1.05,
                y: -3,
              }}
              className="border border-[#442d16f5] rounded-2xl py-10 bg-[#291b0ef5] duration-300 text-center"
            >
              <h1 className="text-2xl font-bold text-[#ff8205f5] font-oswald">
                4.9/5
              </h1>

              <h2 className="text-2xl font-bold mt-2">
                Rating
              </h2>
            </motion.div>

            {/* Box 3 */}
            <motion.div
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.7 }}
              whileHover={{
                scale: 1.05,
                y: -3,
              }}
              className="border border-[#442d16f5] rounded-2xl py-10 bg-[#291b0ef5] duration-300 text-center"
            >
              <h1 className="text-2xl font-bold text-[#ff8205f5] font-oswald">
                200+
              </h1>

              <h2 className="text-2xl font-bold mt-2 px-4">
                YouTube Channels Managed
              </h2>
            </motion.div>

            {/* Box 4 */}
            <motion.div
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.7 }}
              whileHover={{
                scale: 1.05,
                y: -3,
              }}
              className="border border-[#442d16f5] rounded-2xl py-10 bg-[#291b0ef5] duration-300 text-center"
            >
              <h1 className="text-2xl font-bold text-[#ff8205f5] font-oswald">
                6+ Years
              </h1>

              <h2 className="text-2xl font-bold mt-2 px-4">
                Experience in Video Editing
              </h2>
            </motion.div>
          </div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.5,
              duration: 0.8,
            }}
            className="flex flex-col sm:flex-row gap-4"
          >
            {/* WORK WITH ME */}
            <Link href="#contact">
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
                className="group px-6 py-5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#8d1b01] to-[#f17a02] transition duration-300 text-xl flex justify-center items-center gap-2 shadow-lg"
              >
                <Play
                  size={22}
                  className="group-hover:translate-x-1 duration-300"
                />

                WORK WITH ME
              </motion.button>
            </Link>

            {/* SEE MY WORK */}
            <Link href="#portfolio">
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
                className="group px-6 py-5 rounded-xl font-semibold text-[#f17a02] border-2 border-[#f17a02] bg-transparent hover:text-white hover:bg-[#f17a02] transition duration-300 text-xl flex justify-center items-center gap-2 shadow-lg"
              >
                <Video
                  size={22}
                  className="group-hover:rotate-6 duration-300"
                />

                SEE MY WORK
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;