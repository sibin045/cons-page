"use client";
import { motion } from "framer-motion";

const jobs = [
  { title: "Frontend Developer", company: "Tech Corp" },
  { title: "Backend Engineer", company: "Cloud Ltd" },
  { title: "UI Designer", company: "Creative Studio" },
];

export default function Jobs() {
  return (
    <section id="jobs" className="py-20 px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">
        Latest Jobs
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {jobs.map((job, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10 }}
            className="bg-gradient-to-br from-blue-900/40 to-black border border-blue-500/20 p-6 rounded-2xl"
          >
            <h3 className="text-xl text-blue-400">{job.title}</h3>
            <p className="text-gray-400 mb-4">{job.company}</p>

            <button className="bg-blue-600 px-4 py-2 rounded-full">
              Apply Now
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}