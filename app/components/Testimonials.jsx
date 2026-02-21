"use client";
import { motion } from "framer-motion";

export default function Testimonials() {
  const reviews = [
    {
      name: "Arun Kumar",
      text: "They helped me land my dream IT job in just 3 weeks!",
    },
    {
      name: "Priya Sharma",
      text: "Professional, supportive and highly efficient recruitment team.",
    },
  ];

  return (
    <section className="py-24 bg-gray-100 px-6 bg-gradient-to-t from-blue-50 to-white">
      <div className="max-w-6xl mx-auto text-center text-blue-700">
        
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-3xl md:text-5xl font-bold"
        >
          What Our Clients Say
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10 mt-16">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-2xl shadow-lg"
            >
              <p className="text-gray-600">"{review.text}"</p>
              <h4 className="mt-6 font-semibold text-blue-600">
                - {review.name}
              </h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}