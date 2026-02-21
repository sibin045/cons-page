"use client";
import { motion } from "framer-motion";
import { Facebook, Instagram, Linkedin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 px-6 pt-20 pb-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10">

        {/* Company Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white">HireHub</h2>
          <p className="mt-4 text-gray-400">
            Connecting talent with opportunity. We help businesses grow and
            candidates build successful careers.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-3">
            <li className="hover:text-white cursor-pointer transition">Home</li>
            <li className="hover:text-white cursor-pointer transition">Services</li>
            <li className="hover:text-white cursor-pointer transition">Jobs</li>
            <li className="hover:text-white cursor-pointer transition">Contact</li>
          </ul>
        </motion.div>

        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-lg font-semibold text-white">Services</h3>
          <ul className="mt-4 space-y-3">
            <li className="hover:text-white cursor-pointer transition">Permanent Hiring</li>
            <li className="hover:text-white cursor-pointer transition">Contract Staffing</li>
            <li className="hover:text-white cursor-pointer transition">Career Guidance</li>
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-lg font-semibold text-white">Contact</h3>
          <div className="mt-4 space-y-4">
            <p className="flex items-center gap-2">
              <Mail size={18} /> info@hirehub.com
            </p>
            <p className="flex items-center gap-2">
              <Phone size={18} /> +91 98765 43210
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <Facebook className="hover:text-white cursor-pointer transition" />
            <Instagram className="hover:text-white cursor-pointer transition" />
            <Linkedin className="hover:text-white cursor-pointer transition" />
          </div>
        </motion.div>

      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-16 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} HireHub. All rights reserved.
      </div>
    </footer>
  );
}