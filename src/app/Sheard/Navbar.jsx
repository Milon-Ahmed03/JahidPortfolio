"use client";

import {
  ArrowUpRight,
  Mail,
  Settings,
  User,
  Video,
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";
import React from "react";

import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="fixed top-0 left-1/2 -translate-x-1/2 w-full z-50 flex items-center justify-between border border-[#5a2508] bg-black/30 backdrop-blur-md py-3 px-5 rounded-2xl mt-2 max-w-[1550px] text-white"
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="flex items-center gap-2"
      >
        <Image
          src="/assets/jahid_hasan.webp"
          alt="Logo"
          width={42}
          height={42}
          className="rounded-full object-cover"
        />

        <h1 className="text-3xl font-oswald tracking-tighter">
          <span className="text-brand-gradient">
            JAHID
          </span>{" "}
          VISUALS
        </h1>
      </motion.div>

      {/* Nav Items */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.35,
          duration: 0.7,
        }}
        className="flex items-center gap-10 font-semibold text-[17px]"
      >
        <motion.div whileHover={{ y: -2 }}>
          <Link
            href="#about"
            className="flex items-center gap-2 hover:text-[#ff9100] duration-300"
          >
            <User size={15} strokeWidth={3} />
            About
          </Link>
        </motion.div>

        <motion.div whileHover={{ y: -2 }}>
          <Link
            href="#portfolio"
            className="flex items-center gap-2 hover:text-[#ff9100] duration-300"
          >
            <Video size={15} strokeWidth={3} />
            Portfolio
          </Link>
        </motion.div>

        <motion.div whileHover={{ y: -2 }}>
          <Link
            href="#services"
            className="flex items-center gap-2 hover:text-[#ff9100] duration-300"
          >
            <Settings size={15} strokeWidth={3} />
            Services
          </Link>
        </motion.div>

        <motion.div whileHover={{ y: -2 }}>
          <Link
            href="#contact"
            className="flex items-center gap-2 hover:text-[#ff9100] duration-300"
          >
            <Mail size={15} strokeWidth={3} />
            Contact
          </Link>
        </motion.div>
      </motion.div>

      {/* Button */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          delay: 0.5,
          duration: 0.7,
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
      >
        <Link href="#contact">
          <button className="px-6 py-2.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#8d1b01] to-[#f17a02] hover:opacity-90 transition flex items-center gap-1.5">
            <ArrowUpRight size={20} />
            GET STARTED
          </button>
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default Navbar;