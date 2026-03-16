"use client";

import { motion } from "framer-motion";
import { 
  Code2, 
  Database, 
  Cloud, 
  Layout, 
  Terminal, 
  Box, 
  Cpu, 
  Palette,
  GitBranch,
  Container
} from "lucide-react";

const technologies = [
  { name: "React", icon: Code2 },
  { name: "TypeScript", icon: Code2 },
  { name: "Next.js", icon: Layout },
  { name: "Python", icon: Terminal },
  { name: "Node.js", icon: Box },
  { name: "html", icon: Database },
  { name: "css", icon: Cloud },
{ name: "javascript", icon: Container },
  { name: "Git", icon: GitBranch },
  { name: "Agentic AI", icon: Cpu },
  { name: "Figma", icon: Palette },
  { name: "Tailwind CSS", icon: Palette },
];

export default function TechMarquee() {
  return (
    <section className="py-20 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Tech Stack
        </h2>
        <p className="text-zinc-400">Technologies I work with</p>
      </motion.div>

      {/* Infinite Scroll Marquee */}
      <div className="relative">
        {/* Gradient fade left */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10" />
        
        {/* Gradient fade right */}
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10" />

        <div className="flex">
          <motion.div
            animate={{
              x: [0, -50 * technologies.length * 2],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 20,
                ease: "linear",
              },
            }}
            className="flex gap-8"
          >
            {/* First set */}
            {technologies.map((tech, index) => (
              <motion.div
                key={`first-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                className="flex-shrink-0 flex items-center gap-3 px-6 py-4 glass rounded-2xl hover:border-[#CCFF00]/30 transition-all duration-300 group"
              >
                <tech.icon className="w-6 h-6 text-[#CCFF00] group-hover:scale-110 transition-transform" />
                <span className="text-white font-medium">{tech.name}</span>
              </motion.div>
            ))}
            
            {/* Duplicate for seamless loop */}
            {technologies.map((tech, index) => (
              <motion.div
                key={`second-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                className="flex-shrink-0 flex items-center gap-3 px-6 py-4 glass rounded-2xl hover:border-[#CCFF00]/30 transition-all duration-300 group"
              >
                <tech.icon className="w-6 h-6 text-[#CCFF00] group-hover:scale-110 transition-transform" />
                <span className="text-white font-medium">{tech.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

