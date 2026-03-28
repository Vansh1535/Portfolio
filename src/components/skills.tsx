"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "Java", "C", "JavaScript", "SQL", "HTML/CSS"],
    gradient: "from-violet-500 to-purple-600",
  },
  {
    title: "Web Development",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Next.js"],
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    title: "AI / Data",
    skills: [
      "Machine Learning",
      "Computer Vision",
      "Image Processing",
      "Data Analysis",
    ],
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "Linux",
      "Jenkins",
      "VS Code",
      "Eclipse",
      "Google Cloud Platform",
      "Android Studio",
    ],
    gradient: "from-orange-500 to-rose-600",
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I work with on a daily basis.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i }}
              className="group"
            >
              <div className="relative rounded-2xl border border-white/5 bg-card p-6 md:p-8 transition-all duration-300 hover:border-white/10 hover:shadow-lg hover:shadow-primary/5">
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`w-1 h-8 rounded-full bg-gradient-to-b ${category.gradient}`}
                  />
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, j) => (
                    <motion.span
                      key={j}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{
                        duration: 0.4,
                        delay: 0.2 + i * 0.1 + j * 0.05,
                      }}
                      className="px-4 py-2 rounded-xl text-sm font-medium glass text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
