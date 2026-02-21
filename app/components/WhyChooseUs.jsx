"use client";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-blue-600 text-white px-6">
      <div className="max-w-5xl mx-auto text-center">
        
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold"
        >
          Why Choose Us?
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10 mt-16">
          {[
            "500+ Successful Placements",
            "100+ Hiring Partners",
            "10+ Years Industry Experience",
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.2 }}
              className="bg-white text-blue-700 p-8 rounded-2xl shadow-xl"
            >
              <h3 className="text-xl font-semibold">{item}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}