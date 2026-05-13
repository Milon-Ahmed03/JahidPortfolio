"use client";

import React, { useState } from "react";

import { motion, AnimatePresence } from "framer-motion";

import {
  CircleHelp,
  ChevronDown,
} from "lucide-react";

const faqs = [
  {
    question: "How do we get started?",
    answer:
      "Simply reach out using any of our contact options to share your vision with us. Once we understand your goals and ideas, we’ll align on the details and begin working on your project. A short call is usually the best way to discuss everything clearly before starting.",
  },

  {
    question: "Can you create videos based on my idea?",
    answer:
      "Yes, absolutely. You can share your concept, mood, theme, colors, or even reference images and we’ll create a fully customized ambience or meditation video based on your vision.",
  },

  {
    question: "How Are the Videos Made?",
    answer:
      "Our videos are carefully crafted using cinematic visuals, ambient effects, smooth animations, sound design, and detailed editing techniques to create immersive and relaxing experiences for viewers.",
  },

  {
    question: "Do you provide commercial usage rights?",
    answer:
      "Yes. Commercial usage rights can be included depending on the project type. You’ll be able to use the content for YouTube channels, businesses, branding, or marketing purposes.",
  },

  {
    question: "How long does it take to create a custom video?",
    answer:
      "The delivery time depends on the complexity and length of the project. Most standard projects are completed within a few days, while larger or highly detailed videos may take longer.",
  },

  {
    question: "What if I'm not satisfied with the final video?",
    answer:
      "Client satisfaction is extremely important to us. Revisions can be provided to make sure the final result aligns with your expectations and overall vision.",
  },

  {
    question: "Do you offer discounts for multiple videos?",
    answer:
      "Yes. Bundle pricing and discounts are available for clients ordering multiple videos or long-term content packages. Feel free to contact us for custom pricing.",
  },

  {
    question: "How long can you make the videos?",
    answer:
      "Videos can be created in different lengths depending on your needs, including short-form content, 1-hour ambience loops, or even extended 8–12 hour sleep and relaxation videos.",
  },
];

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div
      id="faq"
      className="w-full bg-[#020408] py-24 px-4 overflow-hidden"
    >
      {/* Main Container */}
      <div className="max-w-[1500px] mx-auto">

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
          <div className="flex items-center justify-center gap-3 mb-5">

            <motion.div
              initial={{ rotate: -20, opacity: 0 }}
              whileInView={{ rotate: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.15,
                duration: 0.6,
              }}
            >
              <CircleHelp
                className="text-[#c02d00]"
                size={32}
              />
            </motion.div>

            <h1 className="text-4xl md:text-5xl font-oswald font-bold tracking-tight">

              <span className="text-brand-gradient">
                FREQUENTLY ASKED
              </span>

              <span className="text-white">
                {" "}QUESTIONS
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
            className="text-white/40 text-xl max-w-[760px] mx-auto leading-relaxed"
          >
            Got questions? We've got answers. Here are the most common
            questions about our meditation video services.
          </motion.p>

        </motion.div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {faqs.map((faq, index) => {

            const isOpen = openIndex === index;

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 45,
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
                  delay: index * 0.06,
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  y: -3,
                }}
                className="border border-[#3b220d] rounded-2xl bg-[#05070b] overflow-hidden h-fit hover:border-[#5a2d08] duration-300"
              >

                {/* Question */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between text-left px-6 py-10"
                >

                  <h2 className="text-white text-[20px] font-bold leading-snug pr-4">
                    {faq.question}
                  </h2>

                  <motion.div
                    animate={{
                      rotate: isOpen ? 180 : 0,
                    }}
                    transition={{
                      duration: 0.35,
                    }}
                  >
                    <ChevronDown
                      size={24}
                      className="text-[#ff9100]"
                    />
                  </motion.div>

                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>

                  {isOpen && (

                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.4,
                        ease: "easeInOut",
                      }}
                      className="overflow-hidden"
                    >

                      <motion.div
                        initial={{ y: -10 }}
                        animate={{ y: 0 }}
                        exit={{ y: -10 }}
                        transition={{
                          duration: 0.3,
                        }}
                        className="px-6 pb-7"
                      >

                        <div className="border-t border-[#2b1a0d] pt-5">

                          <p className="text-white/45 text-lg leading-relaxed">
                            {faq.answer}
                          </p>

                        </div>

                      </motion.div>

                    </motion.div>

                  )}

                </AnimatePresence>

              </motion.div>
            );
          })}

        </div>

      </div>
    </div>
  );
};

export default FAQPage;