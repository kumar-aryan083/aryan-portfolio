"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Code,
  GraduationCap,
  Trophy,
  ChevronDown,
  Download,
  Mail,
  Server,
  Database,
  Terminal,
} from "lucide-react";
import { resumeData } from "@/components/resume-data";

export default function Portfolio() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1.5s splash screen hook
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <AnimatePresence>
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: "easeInOut" },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-5xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500"
          >
            KA
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "200px" }}
            transition={{ duration: 1.2, ease: "circOut" }}
            className="h-1 mt-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
          />
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <main className="relative min-h-screen px-4 md:px-12 lg:px-24 pb-24 overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="flex flex-col lg:flex-row items-center justify-between min-h-screen pt-20 gap-12">
        {/* Left Side: Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 w-full"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-4">
            {resumeData.basics.name}
          </h1>
          <h2 className="text-xl md:text-3xl text-blue-400 font-medium mb-2">
            {resumeData.basics.title}
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-xl mb-8 leading-relaxed">
            {resumeData.basics.subtitle} <br />
            Based in {resumeData.basics.location}.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => {
                document
                  .getElementById("experience")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-6 py-3 bg-white/10 cursor-pointer hover:bg-white/20 border border-white/10 rounded-full backdrop-blur-md transition-all font-medium flex items-center gap-2"
            >
              View Experience <ChevronDown size={18} />
            </button>
            <button
              onClick={() => window.print()}
              className="px-6 py-3 bg-blue-600 cursor-pointer hover:bg-blue-700 text-white rounded-full transition-all font-medium flex items-center gap-2 shadow-[0_0_20px_rgba(37,99,235,0.3)]"
            >
              <Download size={18} /> Download Resume
            </button>
          </div>

          <div className="mt-12 flex items-center gap-6 text-slate-400">
            <a
              href={`mailto:${resumeData.basics.email}`}
              className="hover:text-blue-400 transition-colors"
            >
              <Mail size={22} />
            </a>
            <a
              href={`https://${resumeData.basics.links[0]}`}
              target="_blank"
              className="hover:text-blue-400 transition-colors font-medium"
            >
              LinkedIn
            </a>
            <a
              href={`https://${resumeData.basics.links[1]}`}
              target="_blank"
              className="hover:text-blue-400 transition-colors font-medium"
            >
              GitHub
            </a>
          </div>
        </motion.div>

        {/* Right Side: Futuristic Glass Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex-1 w-full flex justify-center lg:justify-end"
        >
          {/* Subtle floating animation */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="relative w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl shadow-2xl"
          >
            {/* Background Glow */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-blue-600/20 to-purple-600/20 blur-xl z-[-1]" />

            <div className="relative flex flex-col gap-6">
              {/* Card Header */}
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white shadow-inner">
                  KA
                </div>
                <div>
                  <div className="text-lg font-bold text-white">
                    Key Highlights
                  </div>
                  <div className="text-sm text-blue-400 flex items-center gap-2">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                    </span>
                    Experience & Achievements
                  </div>
                </div>
              </div>

              {/* Stack Icons */}
              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-green-400 hover:border-green-400/30 transition-colors">
                  <Terminal size={20} className="mb-2" />
                  <span className="text-xs font-mono">Node.js</span>
                </div>
                <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-blue-400 hover:border-blue-400/30 transition-colors">
                  <Database size={20} className="mb-2" />
                  <span className="text-xs font-mono">Postgres</span>
                </div>
                <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-yellow-400 hover:border-yellow-400/30 transition-colors">
                  <Server size={20} className="mb-2" />
                  <span className="text-xs font-mono">Prisma</span>
                </div>
              </div>

              {/* Achievements Strip */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
                  <span className="text-purple-300 text-sm">
                    Total Experience
                  </span>
                  <span className="text-purple-200 font-mono font-medium text-sm">
                    6 Months+
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-slate-400 text-sm">LeetCode</span>
                  <span className="text-white font-mono font-medium text-sm">
                    1500+ Rating
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-slate-400 text-sm">DSA Solved</span>
                  <span className="text-white font-mono font-medium text-sm">
                    300+ Problems
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* TOP IMPACT HIGHLIGHTS */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="mb-24 grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {resumeData.achievements.map((ach, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.05] backdrop-blur-sm hover:border-blue-500/30 transition-colors"
          >
            <Trophy className="text-purple-400 mb-4" size={24} />
            <p className="text-slate-200 font-medium">{ach}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="mb-24 pt-12">
        <motion.h3
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-3xl font-bold flex items-center gap-3 mb-12 text-white"
        >
          <Briefcase className="text-blue-500" /> Work Experience
        </motion.h3>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {resumeData.experience.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Timeline dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-slate-900 group-hover:border-blue-500 transition-colors text-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.2)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Briefcase size={16} />
              </div>

              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-sm hover:bg-white/[0.04] transition-all">
                <div className="flex justify-between items-start mb-2 flex-col lg:flex-row lg:items-center gap-2">
                  <h4 className="text-xl font-bold text-slate-100">
                    {exp.role}
                  </h4>
                  <span className="text-xs font-mono text-blue-400 px-3 py-1 bg-blue-500/10 rounded-full">
                    {exp.dates}
                  </span>
                </div>
                <h5 className="text-md text-slate-400 mb-4">
                  {exp.company} • {exp.location}
                </h5>
                <ul className="space-y-3 text-sm text-slate-300">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-blue-500 mt-1">▹</span>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS & SKILLS GRID */}
      <section className="mb-24 grid md:grid-cols-2 gap-12 pt-12">
        {/* Projects */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold flex items-center gap-3 mb-8 text-white"
          >
            <Code className="text-blue-500" /> Projects
          </motion.h3>
          <div className="space-y-6">
            {resumeData.projects.map((proj, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-purple-500/30 transition-all"
              >
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-lg font-bold text-white">{proj.title}</h4>
                  <span className="text-xs text-slate-500">{proj.date}</span>
                </div>
                <p className="text-sm font-mono text-purple-400 mb-4">
                  {proj.stack}
                </p>
                <ul className="space-y-2 text-sm text-slate-300">
                  {proj.bullets.map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold flex items-center gap-3 mb-8 text-white"
          >
            <Trophy className="text-purple-500" /> Technical Skills
          </motion.h3>
          <div className="flex flex-col gap-4">
            {resumeData.skills.map((skill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05]"
              >
                <h4 className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wider">
                  {skill.category}
                </h4>
                <p className="text-slate-200 text-sm leading-relaxed">
                  {skill.details}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="mb-12 pt-12">
        <motion.h3
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold flex items-center gap-3 mb-8 text-white"
        >
          <GraduationCap className="text-blue-500" /> Education
        </motion.h3>
        {resumeData.education.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex flex-col md:flex-row justify-between items-start md:items-center"
          >
            <div>
              <h4 className="text-lg font-bold text-white">
                {edu.institution}
              </h4>
              <p className="text-slate-300">{edu.degree}</p>
            </div>
            <div className="mt-4 md:mt-0 text-right">
              <span className="text-sm text-blue-400 block">{edu.dates}</span>
              <span className="text-sm text-slate-500 block">
                {edu.location}
              </span>
            </div>
          </motion.div>
        ))}
      </section>
    </main>
  );
}
