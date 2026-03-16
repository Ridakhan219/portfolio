"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Mail, User, MessageSquare, Phone, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-zinc-400 mb-8">
            Have a project in mind? Let's create something amazing together.
          </p>
          
          {/* Social Contact Links */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <a 
              href="https://wa.me/923162585596" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass p-4 rounded-2xl flex items-center gap-3 hover:bg-white/10 transition-all group"
              aria-label="WhatsApp"
            >
              <Phone className="w-6 h-6 text-green-500 group-hover:scale-110 transition-transform" />
              <span className="font-medium text-white">WhatsApp</span>
            </a>
            
            <a 
              href="mailto:krida4557@gmail.com" 
              className="glass p-4 rounded-2xl flex items-center gap-3 hover:bg-white/10 transition-all group"
              aria-label="Email"
            >
              <Mail className="w-6 h-6 text-[#8B5CF6] group-hover:scale-110 transition-transform" />
              <span className="font-medium text-white">Email</span>
            </a>
            
            <a 
              href="https://linkedin.com/in/rida-khan-799b182ba" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass p-4 rounded-2xl flex items-center gap-3 hover:bg-white/10 transition-all group"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6 text-[#0077B5] group-hover:scale-110 transition-transform" />
              <span className="font-medium text-white">LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="glass rounded-3xl p-8 md:p-12 max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              Connect Directly
            </h3>
            <p className="text-zinc-400 mb-8">
              Reach out anytime!
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

