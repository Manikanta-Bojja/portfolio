"use client";

import { useState } from "react";
import type { Mode } from "../types/portfolio";

interface SkillsProps {
  mode: Mode;
}

const SKILLS = [
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "SQL",
  "Pandas",
  "Scikit-learn",
  "OpenCV",
  "Cybersecurity",
  "Linux",
  "Git",
  "REST APIs",
  "Docker",
  "NLP",
  "LLMs",
];

const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "Bash"],
  },
  {
    title: "AI / ML",
    items: ["Machine Learning", "Deep Learning", "NLP", "LLMs", "Transformers", "Scikit-learn"],
  },
  {
    title: "Backend & APIs",
    items: ["Node.js", "Express", "REST APIs", "Authentication", "Database Design"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Responsive UI"],
  },
  {
    title: "Security",
    items: ["Cybersecurity", "Reconnaissance", "Vulnerability Analysis", "IDS Concepts"],
  },
  {
    title: "Tools & Platforms",
    items: ["Git", "Docker", "Linux", "Pandas", "OpenCV"],
  },
];

function SkillPill({ label, mode }: { label: string; mode: Mode }) {
  return (
    <span
      className={`mx-2 inline-flex shrink-0 rounded-full border px-4 py-2 text-sm font-medium ${
        mode === "data"
          ? "border-orange-200 bg-white text-slate-800"
          : "border-green-500/25 bg-zinc-900 text-green-300"
      }`}
    >
      {label}
    </span>
  );
}

export default function Skills({ mode }: SkillsProps) {
  const [showAllSkills, setShowAllSkills] = useState(false);

  return (
    <section id="skills" className="space-y-6">
      <div className="space-y-3">
        <p
          className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] ${
            mode === "data"
              ? "border-orange-200 bg-orange-50 text-orange-700"
              : "border-green-500/25 bg-green-500/10 text-green-300"
          }`}
        >
          Skills
        </p>

        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Proof Through Tools</h2>
      </div>

      <div
        className={`relative overflow-hidden rounded-3xl border py-6 ${
          mode === "data"
            ? "border-orange-200/70 bg-gradient-to-r from-orange-50 via-white to-orange-50"
            : "border-green-500/20 bg-gradient-to-r from-zinc-950 via-black to-zinc-950"
        }`}
      >
        <div
          className={`pointer-events-none absolute inset-y-0 left-0 w-24 z-10 ${
            mode === "data"
              ? "bg-gradient-to-r from-orange-50 to-transparent"
              : "bg-gradient-to-r from-zinc-950 to-transparent"
          }`}
        />
        <div
          className={`pointer-events-none absolute inset-y-0 right-0 w-24 z-10 ${
            mode === "data"
              ? "bg-gradient-to-l from-orange-50 to-transparent"
              : "bg-gradient-to-l from-zinc-950 to-transparent"
          }`}
        />

        <div className="skills-marquee-track">
          {[...SKILLS, ...SKILLS].map((skill, i) => (
            <SkillPill key={`${skill}-${i}`} label={skill} mode={mode} />
          ))}
        </div>

        <div className="skills-marquee-track skills-marquee-track-reverse mt-4">
          {[...SKILLS.slice().reverse(), ...SKILLS.slice().reverse()].map((skill, i) => (
            <SkillPill key={`reverse-${skill}-${i}`} label={skill} mode={mode} />
          ))}
        </div>
      </div>

      <div className="space-y-5">
        <button
          type="button"
          onClick={() => setShowAllSkills((prev) => !prev)}
          className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
            mode === "data"
              ? "border-orange-300 bg-white text-slate-800 hover:bg-orange-50"
              : "border-green-500/30 bg-zinc-900 text-green-300 hover:bg-zinc-800"
          }`}
        >
          <span>{showAllSkills ? "Hide Skills" : "View All Skills"}</span>
          <span className={`transition-transform duration-300 ${showAllSkills ? "rotate-180" : "rotate-0"}`} aria-hidden="true">↓</span>
        </button>

        {showAllSkills && (
          <div
            className={`grid gap-4 rounded-3xl border p-5 md:grid-cols-2 xl:grid-cols-3 ${
              mode === "data"
                ? "border-orange-200/70 bg-white"
                : "border-green-500/20 bg-zinc-950/80"
            }`}
          >
            {SKILL_GROUPS.map((group) => (
              <article
                key={group.title}
                className={`rounded-2xl border p-4 ${
                  mode === "data"
                    ? "border-orange-200/70 bg-orange-50/40"
                    : "border-green-500/20 bg-zinc-900/70"
                }`}
              >
                <h3 className={`text-sm font-semibold uppercase tracking-[0.14em] ${mode === "data" ? "text-orange-700" : "text-green-300"}`}>
                  {group.title}
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${
                        mode === "data"
                          ? "border-orange-200 bg-white text-slate-700"
                          : "border-green-500/25 bg-zinc-950 text-green-200"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
