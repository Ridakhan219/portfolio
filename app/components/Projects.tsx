"use client";

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

interface Project {
  title: string;
  description: string;
  techBadges: string[];
  aiBadges: string[];
  githubLink?: string;
  liveLink?: string;
}

const projects: Project[] = [
  {
    title: "AI Assistent ",
    description: "COMMING SOON  A Enterprise analytics dashboard with real-time data visualization, predictive insights, and AI-powered recommendations. Built with Next.js and integrated with Python ML models.",
    techBadges: ["Next.js", "React", "Tailwind CSS"],
    aiBadges: ["Python", "Machine Learning", "Agentic AI"],
    githubLink: "https://github.com",
    liveLink: "https://example.com",
  },
  {
    title: "weather Web",
    description: "A responsive web app utilizing asynchronous API calls to provide live atmospheric insights, multi-city forecasts, and dynamic condition-based styling.",
    techBadges: ["React", "javascript", "Node.js", "tailwindCss"],
    aiBadges:[],
    githubLink: "https://github.com/Ridakhan219/weather-app.git",
    liveLink: "https://weather-app-plum-six-27.vercel.app",
  },
  {
    title: "To-DO list",
    description: "The classic To-Do list, upgraded for 2026. A clean, minimalist interface powered by AI to help you stop procrastinating and start doing. Simply type a goal, and let the AI handle the organization.",
    techBadges: ["Next.js", "TypeScript", "javascript", "react"],
    aiBadges: [],
    githubLink: "https://github.com/Ridakhan219/todolist.git",
    liveLink: "https://todolist-six-zeta-69.vercel.app",
  },
  {
    title: "Netflix ui",
    description: "Rebuilt the Netflix UI. Focused on high-performance rendering, buttery-smooth Framer Motion transitions, and a 100% pixel-perfect responsive layout",
    techBadges: ["React", "TypeScript", "Web3", "javascript"],
    aiBadges: [],
    githubLink: "https://github.com/Ridakhan219/netflix-ui.git",
    liveLink:"https://netflix-ui-rosy.vercel.app",
  },
  {
    title: "shop.co",
    description: "Shop.co is a high-performance e-commerce frontend built with a focus on sleek UI and seamless user experience. It features a fully responsive design, dynamic product discovery, and an optimized mobile-first checkout flow.",
    techBadges: ["React", "TypeScript", "javascript", "Node.js"],
    aiBadges: [],
    githubLink: "https://github.com/Ridakhan219/Shop.co-web.git",
    liveLink: "https://shop-co-web-steel.vercel.app",
  },
  {
    title: "Growth Mindset",
    description: "Growth Mindset Challenge | An interactive web application built with Streamlit and Python to help users track progress, set daily goals, and develop a resilient mindset through data-driven insights.",
    techBadges: ["python", "html", "streamlit", "css"],
    aiBadges: ["Python"],
    githubLink: "https://github.com/Ridakhan219/Growth-Mindset.git",
    liveLink:"https://ridasgrowthmindset.streamlit.app/",
  },
  {
    title: "Quick recipe Blog",
    description: "A responsive and lightweight recipe blog web application designed for quick browsing of delicious meals. Features include an interactive ingredient list, easy search functionality, and a clean UI",
    techBadges: ["Next.js", "TypeScript", "tailwind Css" , "react"],
    aiBadges: [],
    githubLink: "https://github.com/Ridakhan219/MILESTONE-3-BLOG-website.git",
    liveLink:"https://milestone-3-blog-website-tt6p.vercel.app",
  },
  {
    title: "Unit convertor",
    description: "Stop Googling conversion factors. Built with Python and Streamlit, this web application provides a clean, lightning-fast interface for converting complex units across physics, engineering, and everyday life. No ads, no pop-ups—just the data you need.",
    techBadges: ["Next.js", "python", "streamlit", "react"],
    aiBadges: ["Python"],
    githubLink: "https://github.com/Ridakhan219/Unit-Converter.git",
    liveLink:"https://ridasunitconverter.streamlit.app/",
  },
  {
    title: "personal library",
    description: "A lightweight, Streamlit-based dashboard to manage your personal book collection. Keep track of what you've read, your current reading list, and your wishlist in one centralized place. Built for readers who want to spend more time reading and less time organizing",
    techBadges: ["Next.js", "react", "streanlit", "python"],
    aiBadges: ["Python"],
    githubLink: "https://github.com/Ridakhan219/Personal-library.git",
    liveLink:"https://ridaspersonallibrary.streamlit.app/",
  },  {
    title: "Password strength",
    description: "A sleek, privacy-focused Streamlit application that evaluates password complexity in real-time. Designed to educate users on entropy, common patterns, and the importance of multi-factor character sets—all without ever storing or transmitting your sensitive data.",
    techBadges: ["Next.js", "react", "streanlit", "python" ],
    aiBadges: ["Python"],
    githubLink: "https://github.com/Ridakhan219/Password-Strength.git",
    liveLink:"https://ridaspasswordstrength.streamlit.app/",
  },  
  {
    title: "Figma WhiteSpace",
    description: "Whitepace is a project management tool that helps teams collaborate, plan, and manage everyday tasks efficiently. It keeps work organized and improves team productivity. ",
    techBadges: ["react" , "next.js" , "tailwind Css"],
    aiBadges: [],
    liveLink:"https://website-murex-gamma-76.vercel.app/",
    
  },
  {
    title: "Figma E-commerce",
    description: " E-Commerce is a modern online shopping platform where users can browse products, add items to cart, and purchase easily. It provides a clean and user-friendly interface for a smooth shopping experience.",
    techBadges: ["react" , "next.js" , "tailwind Css"],
    aiBadges: [],
    liveLink:"https://shop-black.vercel.app/",
  },
  {
    title: "figma SellEase ",
    description: "Selling on the internet like a pro helps businesses reach more customers and grow online. It focuses on simple strategies and tools that make online selling easier and more effective. ",
    techBadges: ["react" , "next.js" , "tailwind Css"],
    aiBadges: [],
    liveLink:"https://assigment-2-8888.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              A showcase of my work at the intersection of cutting-edge frontend development and AI innovation.
            </p>
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className={
                index === 0 || index === 3
                  ? "md:col-span-2"
                  : index === 4
                  ? "md:col-span-2 lg:col-span-2"
                  : ""
              }
            >
              <ProjectCard
                title={project.title}
                description={project.description}
                techBadges={project.techBadges}
                aiBadges={project.aiBadges}
                githubLink={project.githubLink}
                liveLink={project.liveLink}
                index={index}
              />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
