"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  techBadges: string[];
  aiBadges: string[];
  image?: string;
  githubLink?: string;
  liveLink?: string;
  index: number;
}

export default function ProjectCard({
  title,
  description,
  techBadges,
  aiBadges,
  image,
  githubLink,
  liveLink,
  index,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-3xl glass p-6 md:p-8 hover:border-[#CCFF00]/30 transition-all duration-500"
    >
      {/* Hover glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/5 to-[#CCFF00]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Card content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#CCFF00] flex items-center justify-center">
            <ArrowUpRight className="w-6 h-6 text-[#0A0A0A]" />
          </div>
          <div className="flex gap-2">
            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              >
                <Github className="w-4 h-4 text-zinc-400" />
              </a>
            )}
            {liveLink && (
              <a
                href={liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-zinc-400" />
              </a>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-[#CCFF00] transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-zinc-400 mb-6 leading-relaxed">
          {description}
        </p>

        {/* Tech Badges */}
        <div className="mb-4">
          <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Tech Stack</p>
          <div className="flex flex-wrap gap-2">
            {techBadges.map((badge, i) => (
              <span
                key={i}
                className="px-3 py-1 text-xs font-medium rounded-full bg-[#8B5CF6]/20 text-[#8B5CF6] border border-[#8B5CF6]/30"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* AI Logic Badges */}
        {aiBadges.length > 0 && (
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">AI Logic</p>
            <div className="flex flex-wrap gap-2">
              {aiBadges.map((badge, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-[#CCFF00]/20 text-[#CCFF00] border border-[#CCFF00]/30"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#CCFF00]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.article>
  );
}

