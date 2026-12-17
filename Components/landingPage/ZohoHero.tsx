"use client";

import { motion } from "framer-motion";
import Logo from "@/public/logo.png";
import { PiCheckCircleFill } from "react-icons/pi";
import { Link } from "lucide-react";
import zoho1 from "@/public/zoho/zoho-Book.jpeg";
import Image from "next/image";

export default function ZohoHero() {
  return (
    <section className="relative overflow-hidden py-28 px-6">
      {/* GRID */}
      <div
        className="
          absolute inset-0 opacity-30
          bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)]
          bg-[size:80px_80px]
        "
      />

      {/* BLURS */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-(--color-primary)/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-(--color-secondary)/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          {/* BADGE */}
          <div
            className="
              inline-flex items-center gap-4
              md:px-8 md:py-4 py-2 px-4
              rounded-full
              border border-white/10
              bg-white/10
              backdrop-blur-xl
              shadow-[0_10px_40px_rgba(0,0,0,0.08)]
            "
          >
            <span className="text-(--color-black-1) md:text-lg text-sm">
              In collaboration with{" "}
              <span className="font-bold text-(--color-primary)">
                Zoho Books
              </span>
            </span>
          </div>

          {/* HEADING */}
          <h1
            className="
              mt-10
              text-3xl md:text-5xl
              font-black
              leading-tight
              text-(--color-black-1)
            "
          >
            Upskill with{" "}
            <span
              className="
                bg-gradient-to-r
                from-(--color-primary)
                to-(--color-secondary)
                text-transparent bg-clip-text
              "
            >
              Zoho Books
            </span>{" "}
            Programs
          </h1>

          {/* DESCRIPTION */}
          <p
            className="
              mt-8
              max-w-6xl mx-auto
              text-sm md:text-lg leading-relaxed
              text-(--color-gray-2)
            "
          >
            Industry-ready learning programs designed to build practical
            accounting, bookkeeping, and business finance skills through
            hands-on training, real-world workflows, and project-based
            learning with Zoho Books. Develop the skills needed to manage
            business transactions, generate financial reports, and
            understand modern accounting processes.
          </p>

          {/* CORNIXE × ZOHO BOOKS COLLABORATION */}
          <div className="mt-12 flex justify-center">
            <div
              className="
                flex flex-col sm:flex-row
                items-center justify-center
                gap-6 sm:gap-10 md:gap-14
                w-full max-w-4xl
                rounded-3xl
                border border-white/60
                bg-white/70
                px-6 py-8 md:px-12 md:py-10
                shadow-xl shadow-violet-100/40
                backdrop-blur-xl
              "
            >
              {/* CORNIXE LOGO */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="
                  h-28 w-28
                  md:h-48 md:w-48
                  flex items-center justify-center
                  shrink-0
                "
              >
                <Image
                  src={Logo}
                  alt="Cornixe Logo"
                  width={220}
                  height={220}
                  priority
                  className="h-full w-full object-contain"
                />
              </motion.div>

              {/* LINK ICON */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="
                  flex items-center justify-center
                  shrink-0
                  text-(--color-black-1)
                "
              >
                <Link
                  className="
                    h-9 w-9
                    md:h-12 md:w-12
                    stroke-[2.5]
                  "
                />
              </motion.div>

              {/* ZOHO BOOKS LOGO */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="
                  h-28 w-28
                  md:h-48 md:w-48
                  flex items-center justify-center
                  shrink-0
                "
              >
                <Image
                  src={zoho1}
                  alt="Zoho Books Logo"
                  width={220}
                  height={220}
                  className="h-full w-full object-contain"
                />
              </motion.div>
            </div>
          </div>

          {/* STATS */}
          <div
            className="
              mt-10
              flex flex-wrap
              items-center
              justify-center
              gap-8
              text-(--color-gray-1)
            "
          >
            <div className="flex items-center gap-2 text-black-1">
              <PiCheckCircleFill className="text-(--color-primary)" />
              18+ Courses
            </div>

            <div className="flex items-center gap-2 text-black-1">
              <PiCheckCircleFill className="text-(--color-primary)" />
              Zoho Books Certified
            </div>

            <div className="flex items-center gap-2 text-black-1">
              <PiCheckCircleFill className="text-(--color-primary)" />
              25k+ Learners
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
