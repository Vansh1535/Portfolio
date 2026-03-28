"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A passionate developer with a strong foundation in web technologies and AI.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground leading-relaxed text-lg">
              I&apos;m Vansh Lilani, a Computer Engineering student at Shah and Anchor Kutchhi Engineering College, Mumbai.
              Currently interning as a MERN Stack Developer at Deepcytes, where I build phishing simulation systems
              for cybersecurity training.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              I&apos;m passionate about building innovative solutions at the intersection of web development and artificial intelligence.
              From AI-powered platforms to computer vision systems, I love tackling real-world challenges with code.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground">
                <MapPin size={14} /> Thane, Maharashtra
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground">
                <Calendar size={14} /> B.Tech 2023–2027
              </span>
            </div>
          </motion.div>

          {/* Education card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="gradient-border p-[1px] rounded-2xl">
              <div className="bg-card rounded-2xl p-8 space-y-6">
                <div className="flex items-center gap-4 mb-2">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <GraduationCap className="text-primary" size={28} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Education</h3>
                    <p className="text-sm text-muted-foreground">Academic Background</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="glass rounded-xl p-5">
                    <h4 className="font-medium text-foreground mb-1">
                      Shah and Anchor Kutchhi Engineering College
                    </h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      B.Tech in Computer Engineering
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        Sep 2023 – May 2027
                      </span>
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                        CGPA: 7.65
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                      <MapPin size={12} /> Mumbai, Maharashtra
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
