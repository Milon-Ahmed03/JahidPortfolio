"use client";

import React from "react";

import { motion } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";

import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import {
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
} from "lucide-react";

const testimonials = [
  {
    name: "Lisa Park",
    role: "Wellness Entrepreneur",
    company: "Inner Balance",

    review:
      "Jahid doesn't just create videos, he creates experiences. Each video is crafted with such attention to detail that it resonates deeply with viewers.",
  },

  {
    name: "Michael Ross",
    role: "YouTube Creator",
    company: "Calm Escape",

    review:
      "The ambience videos completely transformed my channel. My watch time increased massively and viewers keep coming back every day.",
  },

  {
    name: "Sarah Johnson",
    role: "Meditation Coach",
    company: "Soul Space",

    review:
      "Absolutely stunning work. The visuals feel cinematic and relaxing at the same time. Highly recommended for any wellness brand.",
  },
];

const TestimonialPage = () => {
  return (
    <div
      id="clients"
      className="w-full bg-[#020408] py-24 px-4 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto relative">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-oswald font-bold tracking-tighter">

            <span className="text-white">
              WHAT
            </span>

            <span className="text-brand-gradient">
              {" "}CLIENTS SAY
            </span>

          </h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.2,
              duration: 0.7,
            }}
            className="text-white/40 text-2xl mt-5 max-w-[700px] mx-auto"
          >
            Don't just take our word for it. Here's what our satisfied clients
            have to say about their experience working with us.
          </motion.p>
        </motion.div>

        {/* Custom Arrows */}
        <motion.div
          whileHover={{
            scale: 1.1,
            x: -3,
          }}
          whileTap={{ scale: 0.92 }}
          className="testimonial-prev absolute left-0 top-1/2 -translate-y-1/2 z-20 cursor-pointer text-[#d35400]"
        >
          <ChevronLeft size={50} />
        </motion.div>

        <motion.div
          whileHover={{
            scale: 1.1,
            x: 3,
          }}
          whileTap={{ scale: 0.92 }}
          className="testimonial-next absolute right-0 top-1/2 -translate-y-1/2 z-20 cursor-pointer text-[#d35400]"
        >
          <ChevronRight size={50} />
        </motion.div>

        {/* Slider */}
        <Swiper
          modules={[Autoplay, Navigation]}

          navigation={{
            prevEl: ".testimonial-prev",
            nextEl: ".testimonial-next",
          }}

          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}

          speed={1000}

          loop={true}

          spaceBetween={30}
        >
          {testimonials.map((item, index) => (

            <SwiperSlide key={index}>

              <motion.div
                initial={{
                  opacity: 0,
                  y: 50,
                  scale: 0.96,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  y: -6,
                  scale: 1.01,
                }}
                className="max-w-[630px] h-[330px] mx-auto bg-[#221910] border border-[#5c320c] rounded-3xl p-12"
              >
                {/* Quote */}
                <motion.div
                  initial={{ rotate: -10, opacity: 0 }}
                  whileInView={{ rotate: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.2,
                    duration: 0.5,
                  }}
                  className="flex justify-center mb-6"
                >
                  <Quote
                    className="text-[#e47113]"
                    size={30}
                  />
                </motion.div>

                {/* Stars */}
                <div className="flex justify-center gap-1 mb-8">

                  {[...Array(5)].map((_, i) => (

                    <motion.div
                      key={i}
                      initial={{
                        opacity: 0,
                        scale: 0,
                      }}
                      whileInView={{
                        opacity: 1,
                        scale: 1,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.1 * i,
                        type: "spring",
                        stiffness: 250,
                      }}
                    >
                      <Star
                        size={20}
                        fill="#ffb22c"
                        className="text-[#ffb22c]"
                      />
                    </motion.div>

                  ))}

                </div>

                {/* Review */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.25,
                    duration: 0.6,
                  }}
                  className="text-white leading-relaxed text-center mb-10"
                >
                  "{item.review}"
                </motion.p>

                {/* User */}
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.35,
                    duration: 0.6,
                  }}
                  className="flex items-center justify-center gap-5"
                >
                  <motion.div
                    whileHover={{
                      rotate: 6,
                      scale: 1.08,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                    }}
                    className="w-16 h-16 rounded-full bg-[#2e1a08] flex items-center justify-center text-[#ff9100] font-bold text-xl"
                  >
                    {item.name.charAt(0)}
                  </motion.div>

                  <div>
                    <h2 className="text-white text-xl font-bold">
                      {item.name}
                    </h2>

                    <p className="text-white/50">
                      {item.role}
                    </p>

                    <p className="text-white/50">
                      {item.company}
                    </p>
                  </div>
                </motion.div>
              </motion.div>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>
    </div>
  );
};

export default TestimonialPage;