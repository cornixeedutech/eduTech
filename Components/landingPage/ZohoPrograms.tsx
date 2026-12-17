
"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import zohoBooks from "@/public/zoho/zoho-Book.jpeg";

export default function ZohoCertifiedPrograms() {
  return (
    <section
      className="
        relative overflow-hidden
        px-6
        pt-4 pb-8
        md:pt-8 md:pb-16
      "
    >
      {/* GRID */}
      <div
        className="
          absolute inset-0 opacity-30
          bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)]
          bg-[size:80px_80px]
        "
      />

      {/* BLURS */}
      <div
        className="
          absolute top-10 left-10
          w-72 h-72
          bg-(--color-primary)/20
          rounded-full blur-3xl
        "
      />

      <div
        className="
          absolute bottom-10 right-10
          w-72 h-72
          bg-(--color-secondary)/20
          rounded-full blur-3xl
        "
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ZOHO BOOKS LOGO */}
        <motion.div
          initial={{
            opacity: 0,
            y: -20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
          }}
          className="
            flex
            justify-center
            items-center
            overflow-visible
            -mt-4
            md:-mt-6
          "
        >
          <Image
            src={zohoBooks}
            alt="Zoho Books"
            width={400}
            height={400}
            priority
            className="
              object-contain
              h-44 w-44
              md:h-60 md:w-60
              lg:h-72 lg:w-72
            "
          />
        </motion.div>
      </div>
    </section>
  );
}
