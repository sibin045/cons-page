"use client";
import { motion } from "framer-motion";
import { Briefcase, Users, GraduationCap } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Briefcase size={40} />,
      title: "Permanent Hiring",
      desc: "We connect companies with top-tier long-term professionals.",
    },
    {
      icon: <Users size={40} />,
      title: "Contract Staffing",
      desc: "Flexible workforce solutions tailored for project-based needs.",
    },
    {
      icon: <GraduationCap size={40} />,
      title: "Career Guidance",
      desc: "Resume building, interview coaching, and career development support.",
    },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto text-center text-blue-700">
        
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold"
        >
          Our Services
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10 mt-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-300 border"
            >
              <div className="text-blue-600 mb-4 flex justify-center">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-4 text-gray-600">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}