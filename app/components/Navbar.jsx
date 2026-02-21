"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed w-full z-50 backdrop-blur-md bg-black/40 border-b border-blue-500/20"
    >
      <div className="flex justify-between items-center px-6 py-4">
        <h1 className="text-xl md:text-2xl font-bold text-blue-400">
          JobConstancy
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-gray-300">
          <Link href="#services" className="hover:text-blue-400 transition">
            Services
          </Link>
          <Link href="#jobs" className="hover:text-blue-400 transition">
            Jobs
          </Link>
          <Link href="#contact" className="hover:text-blue-400 transition">
            Contact
          </Link>
          <Link href="#Testimonials" className="hover:text-blue-400 transition">
            Testimonials
          </Link>
          <Link href="#WhyChooseUs" className="hover:text-blue-400 transition">
           WhyChooseUs
          </Link>
           <Link href="#about" className="hover:text-blue-400 transition">
            About
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-blue-400"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col items-center gap-4 pb-4 bg-black/80">
          <Link href="#services" onClick={() => setOpen(false)}>
            Services
          </Link>
          <Link href="#jobs" onClick={() => setOpen(false)}>
            Jobs
          </Link>
          <Link href="#contact" onClick={() => setOpen(false)}>
            Contact
          </Link>
          <Link href="#Testimonials" onClick={() => setOpen(false)}>
            Testimonials
          </Link>
          <Link href="#WhyChooseUs" onClick={() => setOpen(false)}>
            WhyChooseUs
          </Link>
          <Link href="#about" onClick={() => setOpen(false)}>
            About
          </Link>
        </div>
      )}
    </motion.nav>
  );
}