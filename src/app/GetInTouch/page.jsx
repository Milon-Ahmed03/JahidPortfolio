"use client";

import React from "react";

import { motion } from "framer-motion";

import {
  Mail,
  Phone,
  User,
  Send,
  MessageCircle,
} from "lucide-react";

import {
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
} from "react-icons/fa6";

const GetInTouchPage = () => {
  return (
    <div
      id="contact"
      className="w-full bg-[#020408] py-20 px-4 overflow-hidden"
    >
      {/* Main Container */}
      <div className="max-w-[1400px] mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-3">

            <motion.div
              initial={{ rotate: -15, opacity: 0 }}
              whileInView={{ rotate: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.15,
                duration: 0.6,
              }}
            >
              <MessageCircle
                className="text-[#c02d00]"
                size={28}
              />
            </motion.div>

            <h1 className="text-4xl md:text-5xl font-oswald font-bold tracking-tight">

              <span className="text-[#d35400]">
                GET IN
              </span>

              <span className="text-white">
                {" "}TOUCH
              </span>

            </h1>

          </div>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.25,
              duration: 0.7,
            }}
            className="text-white/40 text-lg md:text-xl max-w-[760px] mx-auto leading-relaxed"
          >
            Ready to elevate your brand with premium ambience and
            meditation visuals? Let's connect to discuss your goals
            and create exceptional content that resonates with your
            audience.
          </motion.p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-col gap-6 h-full"
          >
            {/* Email Box */}
            <motion.div
              whileHover={{
                y: -5,
                scale: 1.01,
              }}
              transition={{
                type: "spring",
                stiffness: 250,
              }}
              className="border border-[#3b220d] rounded-3xl p-7 bg-[#05070b] flex-1 hover:border-[#5a2d08] duration-300"
            >
              <div className="flex items-start gap-4">

                <motion.div
                  whileHover={{
                    rotate: 6,
                    scale: 1.08,
                  }}
                  className="bg-[#241307] p-2 rounded-2xl text-[#ff9100]"
                >
                  <Mail size={20} />
                </motion.div>

                <div>

                  <h2 className="text-white/40 text-xl font-bold mb-1">
                    Email Us
                  </h2>

                  <p className="text-white/40 mb-3">
                    Send us an email anytime
                  </p>

                  <p className="text-[#ff9100] font-semibold">
                    dreamyjahidul@gmail.com
                  </p>

                </div>

              </div>
            </motion.div>

            {/* Call Box */}
            <motion.div
              whileHover={{
                y: -5,
                scale: 1.01,
              }}
              transition={{
                type: "spring",
                stiffness: 250,
              }}
              className="border border-[#3b220d] rounded-3xl p-7 bg-[#05070b] flex-1 hover:border-[#5a2d08] duration-300"
            >
              <div className="flex items-start gap-4">

                <motion.div
                  whileHover={{
                    rotate: 6,
                    scale: 1.08,
                  }}
                  className="bg-[#241307] p-2 rounded text-[#ff9100]"
                >
                  <Phone size={20} />
                </motion.div>

                <div>

                  <h2 className="text-white/40 text-xl font-bold mb-1">
                    Call Us
                  </h2>

                  <p className="text-white/40 mb-3">
                    Call us Anytime
                  </p>

                  <p className="text-[#ff9100] font-semibold">
                    +8801777333714
                  </p>

                </div>

              </div>
            </motion.div>

            {/* Social Box */}
            <motion.div
              whileHover={{
                y: -5,
                scale: 1.01,
              }}
              transition={{
                type: "spring",
                stiffness: 250,
              }}
              className="border border-[#3b220d] rounded-3xl p-8 bg-[#05070b] hover:border-[#5a2d08] duration-300"
            >
              <div className="flex items-start gap-5">

                <motion.div
                  whileHover={{
                    rotate: 6,
                    scale: 1.08,
                  }}
                  className="bg-[#241307] p-2 rounded text-[#ff9100]"
                >
                  <User size={20} />
                </motion.div>

                <div>

                  <h2 className="text-white/40 text-xl font-bold mb-2">
                    Social
                  </h2>

                  <p className="text-white/40 mb-5">
                    Connect with us on any platform for updates and more
                  </p>

                  {/* Social Icons */}
                  <div className="flex items-center gap-6 text-[#ff9100] text-xl">

                    <motion.div
                      whileHover={{
                        scale: 1.2,
                        rotate: 6,
                      }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaInstagram className="cursor-pointer" />
                    </motion.div>

                    <motion.div
                      whileHover={{
                        scale: 1.2,
                        rotate: 6,
                      }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaXTwitter className="cursor-pointer" />
                    </motion.div>

                    <motion.div
                      whileHover={{
                        scale: 1.2,
                        rotate: 6,
                      }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaLinkedinIn className="cursor-pointer" />
                    </motion.div>

                  </div>

                </div>

              </div>
            </motion.div>
          </motion.div>

          {/* Right Side Form */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{
              y: -4,
            }}
            className="border border-[#3b220d] rounded-3xl p-7 bg-[#05070b] h-full"
          >
            <form className="flex flex-col gap-6 h-full">

              {/* Full Name */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.6 }}
              >
                <label className="text-[#ff9100] text-xl font-semibold block mb-3">
                  Full Name *
                </label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full bg-transparent border border-white/40 rounded-xl px-5 py-3 text-white text-base outline-none focus:border-[#ff9100] focus:scale-[1.01] duration-300"
                />
              </motion.div>

              {/* Email */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <label className="text-[#ff9100] text-xl font-semibold block mb-3">
                  Email Address *
                </label>

                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full bg-transparent border border-white/40 rounded-xl px-5 py-3 text-white text-base outline-none focus:border-[#ff9100] focus:scale-[1.01] duration-300"
                />
              </motion.div>

              {/* Project Details */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="flex-1"
              >
                <label className="text-[#ff9100] text-xl font-semibold block mb-3">
                  Project Details *
                </label>

                <textarea
                  rows={6}
                  placeholder="Tell us about your project, goals, and any specific requirements..."
                  className="w-full bg-transparent border border-white/40 rounded-xl px-5 py-4 text-white text-base outline-none resize-none focus:border-[#ff9100] focus:scale-[1.01] duration-300"
                />
              </motion.div>

              {/* Button */}
              <motion.button
                type="submit"
                whileHover={{
                  scale: 1.02,
                  y: -2,
                }}
                whileTap={{ scale: 0.97 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 18,
                }}
                className="w-full bg-gradient-to-r from-[#9e1f00] to-[#f18700] text-white py-4 rounded-2xl text-xl font-bold flex items-center justify-center gap-3 hover:opacity-90 duration-300 mt-auto"
              >
                <motion.div
                  animate={{
                    x: [0, 3, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                  }}
                >
                  <Send size={20} />
                </motion.div>

                SEND MESSAGE
              </motion.button>

            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default GetInTouchPage;