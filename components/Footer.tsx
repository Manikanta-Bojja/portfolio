import type { Mode } from "../types/portfolio";

interface FooterProps {
  mode: Mode;
}

export default function Footer({ mode }: FooterProps) {
  return (
    <footer
      className={`rounded-3xl border px-6 py-8 md:px-10 md:py-10 ${
        mode === "data"
          ? "border-orange-200/70 bg-white/95"
          : "border-green-500/20 bg-zinc-950/85"
      }`}
    >
      <div className="grid gap-8 md:grid-cols-2 md:items-end">
        <div className="space-y-3">
          <h3 className={`text-3xl md:text-4xl font-semibold tracking-tight ${mode === "data" ? "text-slate-900" : "text-white"}`}>
            Manikanta
          </h3>

          <p className={`text-sm md:text-base ${mode === "data" ? "text-slate-700" : "text-slate-200/90"}`}>
            AI/ML & Cybersecurity Engineer
          </p>

          <p className={`max-w-md text-sm md:text-base leading-relaxed ${mode === "data" ? "text-slate-600" : "text-slate-300/85"}`}>
            Let&apos;s build something impactful together.
          </p>
        </div>

        <div className="space-y-4 md:text-right">
          <div className="flex flex-wrap gap-2 md:justify-end">
            {["React", "Next.js", "Tailwind"].map((item) => (
              <span
                key={item}
                className={`rounded-full border px-3 py-1 text-xs font-medium ${
                  mode === "data"
                    ? "border-orange-200 bg-orange-50/60 text-slate-700"
                    : "border-green-500/25 bg-black/60 text-green-300"
                }`}
              >
                {item}
              </span>
            ))}
          </div>

          <p className={`text-sm ${mode === "data" ? "text-slate-500" : "text-slate-400"}`}>
            © 2026 All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
