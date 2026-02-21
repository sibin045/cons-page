"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-900 text-white px-6">
      <div className="text-center max-w-3xl">
        
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold leading-tight"
        >
          Connecting Talent with Opportunity
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-6 text-lg md:text-xl text-gray-200"
        >
          We help companies hire smarter and candidates find their dream careers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex flex-col md:flex-row gap-4 justify-center"
        >
          <button className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
            Find Jobs
          </button>
          <button className="border border-white px-6 py-3 rounded-full hover:bg-white hover:text-blue-700 transition">
            Hire Talent
          </button>
        </motion.div>
      </div>
    </section>
  );
}