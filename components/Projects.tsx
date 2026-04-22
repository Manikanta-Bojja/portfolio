import { dataProjects, cyberProjects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import type { Mode } from "../types/portfolio";

interface ProjectsProps {
  mode: Mode;
}

export default function Projects({ mode }: ProjectsProps) {
  const projects = mode === "data" ? dataProjects : cyberProjects;

  return (
    <section
      id="projects"
      className={`relative overflow-hidden rounded-[2rem] border px-6 py-10 md:px-10 md:py-12 ${
        mode === "data"
          ? "border-orange-200/70 bg-gradient-to-br from-white via-orange-50/70 to-orange-100/50"
          : "border-green-500/20 bg-gradient-to-br from-black via-zinc-950 to-green-950/30"
      }`}
    >
      <div
        className={`pointer-events-none absolute -top-20 right-0 h-56 w-56 rounded-full blur-3xl opacity-40 ${
          mode === "data"
            ? "bg-orange-400/40"
            : "bg-green-500/35"
        }`}
      />
      <div
        className={`pointer-events-none absolute -bottom-24 left-0 h-64 w-64 rounded-full blur-3xl opacity-30 ${
          mode === "data"
            ? "bg-amber-300/40"
            : "bg-emerald-500/20"
        }`}
      />

      <div className="relative z-10 mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-3">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] ${
              mode === "data"
                ? "border-orange-200 bg-white/80 text-orange-700"
                : "border-green-500/25 bg-white/5 text-green-300"
            }`}
          >
            Selected Work
          </div>

          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Projects
          </h2>

          <p className={`max-w-xl text-sm md:text-base leading-relaxed ${mode === "data" ? "text-slate-600" : "text-slate-300/80"}`}>
            A focused set of work spanning AI/ML and cybersecurity, built to show impact, tooling, and the kinds of problems I like solving.
          </p>
        </div>

        <div
          className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm shadow-sm backdrop-blur-md ${
            mode === "data"
              ? "border-orange-200 bg-white/70 text-slate-700"
              : "border-green-500/20 bg-white/5 text-slate-200"
          }`}
        >
          <span className={`h-2.5 w-2.5 rounded-full ${mode === "data" ? "bg-orange-500" : "bg-green-400"}`} />
          {projects.length} featured projects
        </div>
      </div>

      <div className="relative z-10 grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            project={project}
            mode={mode}
          />
        ))}
      </div>
    </section>
  );
}