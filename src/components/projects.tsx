"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Brain, Calendar as CalendarIcon, Mic, Eye, Bot } from "lucide-react";
import { GithubIcon } from "./icons";

const projects = [
  {
    title: "AI Platform",
    description:
      "A modular AI platform integrating multiple AI tools and intelligent agents for automated task assistance with dynamic routing.",
    tech: ["Python", "AI Agents"],
    icon: <Brain size={24} />,
    color: "from-violet-500/20 to-purple-500/20",
    borderColor: "hover:border-violet-500/30",
    points: [
      "Modular architecture with dynamic AI module routing",
      "Backend services for processing user queries",
      "Scalable design for integrating additional AI services",
    ],
    github: "https://github.com/Vansh1535",
  },
  {
    title: "Meeting Scheduler Agent",
    description:
      "An AI scheduling assistant that automates meeting coordination, avaliability checks, and conflict resolution.",
    tech: ["Python", "Automation"],
    icon: <CalendarIcon size={24} />,
    color: "from-cyan-500/20 to-blue-500/20",
    borderColor: "hover:border-cyan-500/30",
    points: [
      "Automated meeting coordination and availability checks",
      "Time conflict resolution and optimized allocations",
      "Natural language to structured calendar event conversion",
    ],
    github: "https://github.com/Vansh1535",
  },
  {
    title: "VoicePrep",
    description:
      "AI-powered voice interaction platform for conversational practice and preparation with speech processing.",
    tech: ["Python", "Speech Processing"],
    icon: <Mic size={24} />,
    color: "from-emerald-500/20 to-teal-500/20",
    borderColor: "hover:border-emerald-500/30",
    points: [
      "Voice interaction platform for conversational practice",
      "Speech input processing and response generation",
      "Modular architecture with speech recognition integration",
    ],
    github: "https://github.com/Vansh1535",
  },
  {
    title: "Diabetic Retinopathy Detection",
    description:
      "Computer vision system for detecting diabetic retinopathy from retinal images using advanced preprocessing.",
    tech: ["Python", "OpenCV"],
    icon: <Eye size={24} />,
    color: "from-rose-500/20 to-pink-500/20",
    borderColor: "hover:border-rose-500/30",
    points: [
      "Ben Graham cropping and CLAHE contrast enhancement",
      "Dataset balancing and augmentation for improved accuracy",
      "End-to-end retinal image analysis pipeline",
    ],
    github: null,
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of projects that showcase my skills and interests.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i }}
              className="group"
            >
              <div
                className={`relative h-full rounded-2xl border border-white/5 bg-card p-6 md:p-8 transition-all duration-500 ${project.borderColor} hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1`}
              >
                {/* Gradient background glow */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary">
                      {project.icon}
                    </div>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
                      >
                        <GithubIcon size={20} />
                      </a>
                    )}
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {project.points.map((point, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-xs text-muted-foreground"
                      >
                        <span className="w-1 h-1 rounded-full bg-primary/60 mt-1.5 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
