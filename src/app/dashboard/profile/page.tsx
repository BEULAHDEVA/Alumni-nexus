"use client";

import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle,
  Code2,
  GraduationCap,
  Link,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Target,
} from "lucide-react";

const PROFILE = {
  name: "Beulah d",
  title: "Computer Science Student",
  institution: "IIT Bombay",
  location: "Mumbai, India",
  email: "beulah.d@iitb.ac.in",
  phone: "+91 98765 43210",
  batch: "Class of 2026",
  rollNumber: "23CS042",
  gpa: "9.1",
  readiness: 92,
  bio:
    "Curious builder focused on full-stack products, data-driven decision making, and thoughtful user experiences. Currently preparing for software engineering and product-focused roles.",
  skills: ["React", "TypeScript", "Next.js", "Python", "SQL", "Machine Learning", "UI Design", "Team Leadership"],
  interests: ["Product Engineering", "AI Tools", "Mentoring", "Hackathons"],
};

const STATS = [
  { label: "Profile Score", value: "92/100", icon: Sparkles, color: "#00D4C8" },
  { label: "Projects", value: "7", icon: Code2, color: "#7C3AED" },
  { label: "Internships", value: "2", icon: Briefcase, color: "#22C55E" },
  { label: "Certifications", value: "5", icon: Award, color: "#F5A623" },
];

const TIMELINE = [
  { title: "Software Engineering Intern", place: "Nexus Labs", date: "May 2025 - Jul 2025", detail: "Built dashboard modules, API integrations, and reusable frontend components." },
  { title: "AI Resume Ranker", place: "Academic Project", date: "Jan 2025", detail: "Designed a scoring workflow for candidate profiles using skills, achievements, and document signals." },
  { title: "Hackathon Finalist", place: "Smart Education Challenge", date: "Nov 2024", detail: "Led frontend design and product flow for an alumni engagement platform." },
];

export default function ProfilePage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-3xl"
        style={{ border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)" }}
      >
        <div className="h-44 relative" style={{ background: "linear-gradient(135deg, #00D4C8, #7C3AED 55%, #F5A623)" }}>
          <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.28), transparent 35%)" }} />
        </div>

        <div className="px-6 md:px-8 pb-8" style={{ background: "rgba(15,22,41,0.88)" }}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 -mt-14">
            <div className="flex flex-col sm:flex-row sm:items-end gap-5">
              <div className="w-28 h-28 rounded-3xl flex items-center justify-center text-4xl font-extrabold border-4 shadow-2xl" style={{ background: "linear-gradient(135deg,#00D4C8,#0084ff)", color: "#0A0F1E", borderColor: "var(--color-bg-secondary)", fontFamily: "Syne, sans-serif" }}>
                Bd
              </div>
              <div className="pb-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full" style={{ background: "rgba(34,197,94,0.15)", color: "#22C55E" }}>
                    <CheckCircle size={12} /> Verified Student
                  </span>
                  <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: "rgba(245,166,35,0.14)", color: "#F5A623" }}>
                    Open to Internships
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>{PROFILE.name}</h1>
                <p className="mt-1" style={{ color: "#00D4C8" }}>{PROFILE.title} · {PROFILE.institution}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="btn-primary flex items-center gap-2">
                <Sparkles size={16} /> Improve Profile
              </button>
              <button className="px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2" style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.75)" }}>
                <Calendar size={16} /> Book Mentor
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mt-6">
            {[
              { icon: Mail, text: PROFILE.email },
              { icon: Phone, text: PROFILE.phone },
              { icon: MapPin, text: PROFILE.location },
              { icon: GraduationCap, text: `${PROFILE.batch} · ${PROFILE.rollNumber}` },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm rounded-xl px-3 py-2" style={{ background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.65)" }}>
                <Icon size={15} style={{ color: "#00D4C8" }} /> {text}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map(({ label, value, icon: Icon, color }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                className="p-5 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <Icon size={18} style={{ color }} />
                <p className="text-2xl font-extrabold mt-3" style={{ fontFamily: "Syne, sans-serif" }}>{value}</p>
                <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>{label}</p>
              </motion.div>
            ))}
          </div>

          <section className="p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <h2 className="text-xl font-bold mb-3" style={{ fontFamily: "Syne, sans-serif" }}>About</h2>
            <p className="leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>{PROFILE.bio}</p>
          </section>

          <section className="p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <h2 className="text-xl font-bold mb-5" style={{ fontFamily: "Syne, sans-serif" }}>Experience & Highlights</h2>
            <div className="space-y-5">
              {TIMELINE.map((item, index) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full mt-1" style={{ background: index === 0 ? "#00D4C8" : "#7C3AED" }} />
                    {index < TIMELINE.length - 1 && <div className="w-px flex-1 mt-2" style={{ background: "rgba(255,255,255,0.1)" }} />}
                  </div>
                  <div className="pb-1">
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="text-sm mt-0.5" style={{ color: "#00D4C8" }}>{item.place} · {item.date}</p>
                    <p className="text-sm mt-2" style={{ color: "rgba(255,255,255,0.5)" }}>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold" style={{ fontFamily: "Syne, sans-serif" }}>Readiness</h2>
              <span className="text-2xl font-extrabold" style={{ color: "#22C55E", fontFamily: "Syne, sans-serif" }}>{PROFILE.readiness}</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
              <div className="h-full rounded-full" style={{ width: `${PROFILE.readiness}%`, background: "linear-gradient(90deg,#00D4C8,#22C55E)" }} />
            </div>
            <p className="text-xs mt-3" style={{ color: "rgba(255,255,255,0.42)" }}>Strong match for frontend, full-stack, and product engineering internships.</p>
          </section>

          <section className="p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <h2 className="font-bold mb-4" style={{ fontFamily: "Syne, sans-serif" }}>Skills</h2>
            <div className="flex flex-wrap gap-2">
              {PROFILE.skills.map((skill) => <span key={skill} className="skill-tag">{skill}</span>)}
            </div>
          </section>

          <section className="p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <h2 className="font-bold mb-4" style={{ fontFamily: "Syne, sans-serif" }}>Goals</h2>
            <div className="space-y-3">
              {PROFILE.interests.map((interest) => (
                <div key={interest} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
                  <Target size={14} style={{ color: "#F5A623" }} /> {interest}
                </div>
              ))}
            </div>
          </section>

          <section className="p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <h2 className="font-bold mb-4" style={{ fontFamily: "Syne, sans-serif" }}>Links</h2>
            <div className="grid grid-cols-2 gap-2">
              {[{ icon: Link, label: "LinkedIn" }, { icon: Code2, label: "GitHub" }, { icon: BookOpen, label: "Portfolio" }, { icon: Star, label: "Resume" }].map(({ icon: Icon, label }) => (
                <button key={label} className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold" style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.65)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <Icon size={14} /> {label}
                </button>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
