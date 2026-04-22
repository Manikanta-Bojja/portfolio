import type { Mode } from "../types/portfolio";

interface AboutMeProps {
  mode: Mode;
}

export default function AboutMe({ mode }: AboutMeProps) {
  return (
    <section
      id="about"
      className={`rounded-3xl border p-6 md:p-10 ${
        mode === "data"
          ? "border-orange-200/70 bg-white"
          : "border-green-500/20 bg-zinc-950/80"
      }`}
    >
      <div className="max-w-3xl space-y-4">
        <p
          className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] ${
            mode === "data"
              ? "border-orange-200 bg-orange-50 text-orange-700"
              : "border-green-500/25 bg-green-500/10 text-green-300"
          }`}
        >
          About Me
        </p>

        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Context Behind The Work</h2>

        <p className={`text-sm md:text-base leading-relaxed ${mode === "data" ? "text-slate-600" : "text-slate-300/85"}`}>
          I am a builder who likes solving practical problems at the intersection of systems, data, and security.
          My focus is simple: design useful software, ship clean implementations, and keep learning through hard
          technical challenges.
        </p>

        <p className={`text-sm md:text-base leading-relaxed ${mode === "data" ? "text-slate-600" : "text-slate-300/85"}`}>
          I enjoy turning ambiguous ideas into stable products, whether that means designing ML pipelines,
          improving backend performance, or building security-first workflows that are easy to maintain.
        </p>
      </div>
    </section>
  );
}
