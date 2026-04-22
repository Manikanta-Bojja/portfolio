import type { Mode, Project } from "../types/portfolio";

interface ProjectCardProps {
  project: Project;
  mode: Mode;
}

export default function ProjectCard({ project, mode }: ProjectCardProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] ${
        mode === "data"
          ? "bg-white/85 border-orange-200/80 shadow-[0_14px_40px_rgba(249,115,22,0.12)] hover:border-orange-300 hover:shadow-[0_24px_70px_rgba(249,115,22,0.22)]"
          : "bg-black/80 border-green-500/30 shadow-[0_14px_40px_rgba(34,197,94,0.16)] hover:border-green-400/60 hover:shadow-[0_24px_70px_rgba(34,197,94,0.28)]"
      }`}
    >
      <div
        className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl transition-opacity duration-300 group-hover:opacity-100 ${
          mode === "data" ? "bg-orange-300/35 opacity-60" : "bg-green-500/25 opacity-50"
        }`}
      />

      <div className={`mb-4 h-1.5 w-20 rounded-full ${mode === "data" ? "bg-gradient-to-r from-orange-400 to-orange-600" : "bg-gradient-to-r from-green-400 to-emerald-500"}`} />

      {/* Title */}
      <h3 className={`text-xl font-semibold tracking-tight ${mode === "data" ? "text-slate-900" : "text-white"}`}>
        {project.title}
      </h3>

      {/* Description */}
      <p className={`mt-3 text-sm leading-relaxed ${mode === "data" ? "text-slate-600" : "text-slate-300/85"}`}>
        {project.description}
      </p>

      {/* Tech Stack as tags */}
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((t: string, i: number) => (
          <span
            key={i}
            className={`rounded-full px-3 py-1 text-[11px] font-medium tracking-wide ${
              mode === "data"
                ? "bg-orange-100 text-orange-700"
                : "bg-green-500/10 text-green-300 border border-green-500/20"
            }`}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Link */}
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-6 inline-flex items-center gap-2 text-sm font-medium transition-transform duration-300 group-hover:translate-x-1 ${
          mode === "data"
            ? "text-orange-700 hover:text-orange-800"
            : "text-green-300 hover:text-green-200"
        }`}
      >
        <span>View Project</span>
        <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}