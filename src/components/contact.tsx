"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";

const contactInfo = [
  {
    icon: <Mail size={20} />,
    label: "Email",
    value: "lilanivansh@gmail.com",
    href: "mailto:lilanivansh@gmail.com",
  },
  {
    icon: <Phone size={20} />,
    label: "Phone",
    value: "+91 9324704780",
    href: "tel:+919324704780",
  },
  {
    icon: <MapPin size={20} />,
    label: "Location",
    value: "Thane, Maharashtra, India",
    href: null,
  },
];

const socials = [
  {
    icon: <GithubIcon size={22} />,
    label: "GitHub",
    href: "https://github.com/Vansh1535",
  },
  {
    icon: <LinkedinIcon size={22} />,
    label: "LinkedIn",
    href: "https://linkedin.com/in/vansh-lilani",
  },
  {
    icon: <Mail size={22} />,
    label: "Email",
    href: "mailto:lilanivansh@gmail.com",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                >
                  {info.href ? (
                    <a
                      href={info.href}
                      className="flex items-center gap-4 p-4 rounded-xl glass hover:bg-white/5 transition-all duration-300 group"
                    >
                      <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">{info.label}</p>
                        <p className="text-sm font-medium">{info.value}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-4 rounded-xl glass">
                      <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">{info.label}</p>
                        <p className="text-sm font-medium">{info.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA and socials */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col justify-between"
          >
            <div className="gradient-border p-[1px] rounded-2xl">
              <div className="bg-card rounded-2xl p-8 text-center space-y-6">
                <div className="p-4 rounded-2xl bg-primary/10 w-fit mx-auto">
                  <Send className="text-primary" size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Let&apos;s Work Together</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    I&apos;m always open to discussing new opportunities, collaborations,
                    and interesting projects.
                  </p>
                </div>
                <a
                  href="mailto:lilanivansh@gmail.com"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-medium text-sm bg-primary text-primary-foreground hover:opacity-90 transition-all duration-300 hover:scale-105 glow"
                >
                  <Mail size={16} />
                  Send an Email
                </a>

                <div className="pt-4 border-t border-white/5">
                  <p className="text-xs text-muted-foreground mb-4">
                    Or find me on
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    {socials.map((social, i) => (
                      <motion.a
                        key={i}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl glass text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all duration-300"
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {social.icon}
                      </motion.a>
                    ))}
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
