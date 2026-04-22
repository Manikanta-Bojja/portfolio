import Image from "next/image";
import type { Mode } from "../types/portfolio";

interface HeroProps {
  mode: Mode;
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.48v-1.7c-2.78.62-3.37-1.36-3.37-1.36-.46-1.2-1.12-1.52-1.12-1.52-.92-.65.07-.64.07-.64 1.02.07 1.56 1.07 1.56 1.07.9 1.58 2.36 1.12 2.93.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.04 1.03-2.76-.1-.27-.45-1.38.1-2.88 0 0 .84-.27 2.75 1.05A9.4 9.4 0 0 1 12 7.13c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.5.2 2.61.1 2.88.64.72 1.03 1.64 1.03 2.76 0 3.93-2.35 4.8-4.58 5.05.36.32.68.95.68 1.92v2.84c0 .27.18.59.69.48A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
      <path d="M4.98 3.5a2.49 2.49 0 1 0 0 4.98 2.49 2.49 0 0 0 0-4.98ZM3.5 8.98h2.96V21H3.5V8.98ZM9.41 8.98h2.84v1.64h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.6V21h-2.96v-5.44c0-1.3-.03-2.98-1.82-2.98-1.82 0-2.1 1.42-2.1 2.88V21H9.41V8.98Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
      <path d="M4 5.75A2.75 2.75 0 0 1 6.75 3h10.5A2.75 2.75 0 0 1 20 5.75v12.5A2.75 2.75 0 0 1 17.25 21H6.75A2.75 2.75 0 0 1 4 18.25V5.75Zm2.75-.25a.25.25 0 0 0-.25.25v.54l5.5 4.13 5.5-4.13v-.54a.25.25 0 0 0-.25-.25H6.75Zm10.75 3.27-4.61 3.46a2.25 2.25 0 0 1-2.68 0L6.25 8.77v9.48c0 .14.11.25.25.25h10.5c.14 0 .25-.11.25-.25V8.77Z" />
    </svg>
  );
}

export default function Hero({ mode }: HeroProps) {
  return (
    <section className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between py-24 min-h-[70vh]">
      {/* LEFT CONTENT */}
      <div className="max-w-xl">
        {/* Badge */}
        <div
          className={`mb-6 inline-flex items-center gap-2 px-4 py-1.5 text-sm rounded-full ${
            mode === "data"
              ? "bg-orange-100 text-orange-600"
              : "bg-green-900 text-green-400"
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-current"></span>
          Available for{" "}
          {mode === "data" ? "AI/ML roles" : "Cybersecurity roles"}
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-semibold leading-[1.1] tracking-tight">
          {mode === "data" ? (
            <>
              Building intelligent systems
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                with clarity.
              </span>
            </>
          ) : (
            <>
              Breaking systems to
              <br />
              <span className="bg-gradient-to-r from-slate-200 to-white bg-clip-text text-transparent">
                secure them better.
              </span>
            </>
          )}
        </h1>

        {/* Description */}
        <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed">
          {mode === "data"
            ? "AI/ML engineer focused on NLP, anomaly detection, and data-driven systems. Turning complex data into actionable intelligence."
            : "Cybersecurity enthusiast focused on intrusion detection, reconnaissance, and vulnerability analysis."}
        </p>

        {/* CTA */}
        <a
          href="#projects"
          className={`inline-block mt-8 px-6 py-3 rounded-xl font-medium transition-all duration-500 hover:scale-105 hover:shadow-lg ${
            mode === "data"
              ? "bg-orange-500 text-white hover:bg-orange-600"
              : "bg-green-500 text-black hover:bg-green-400 shadow-green-500/20"
          }`}
        >
          View Projects →
        </a>

        {/* Cyber subtle terminal line */}
        {mode === "cyber" && (
          <p className="mt-3 text-sm text-green-400 opacity-70 font-mono">
            &gt; system initialized...
          </p>
        )}
      </div>

      <div className="mt-10 md:mt-0 md:self-start flex justify-center">
        <div
          className={`relative w-72 md:w-80 h-96 rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] ${
            mode === "data"
              ? "bg-white border border-gray-200 shadow-[0_16px_40px_rgba(249,115,22,0.16)] hover:shadow-[0_20px_55px_rgba(249,115,22,0.2)]"
              : "bg-zinc-900 border border-green-500/30 shadow-[0_16px_40px_rgba(34,197,94,0.2)] hover:shadow-[0_20px_55px_rgba(34,197,94,0.26)]"
          }`}
        >
          {/* Directional glow behind the card */}
          <div
            className={`pointer-events-none absolute -inset-5 rounded-2xl blur-2xl opacity-60 ${
              mode === "data"
                ? "bg-gradient-to-br from-orange-400/50 via-orange-300/10 to-transparent"
                : "bg-gradient-to-br from-green-500/50 via-green-400/10 to-transparent"
            }`}
          />

          {/* IMAGE */}
          <Image
            src="/mani.png"
            alt="Manikanta"
            fill
            loading="eager"
            sizes="(max-width: 768px) 18rem, 20rem"
            className="object-cover z-10"
          />

          <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-40 bg-gradient-to-t ${
              mode === "data"
                ? "from-orange-950/70 via-white/10 to-transparent"
                : "from-black/85 via-green-950/10 to-transparent"
            }`}
          />

          {/* Text overlay on the image */}
          <div
            className={`absolute inset-x-0 bottom-0 z-20 p-5 backdrop-blur-md ${
              mode === "data"
                ? "bg-white/20 border-t border-white/40"
                : "bg-black/28 border-t border-green-500/20"
            }`}
          >
            <h3
              className={`text-lg font-semibold ${
                mode === "data" ? "text-slate-900" : "text-white"
              }`}
            >
              Manikanta
            </h3>

            <p
              className={`text-sm mt-1 ${
                mode === "data" ? "text-slate-700" : "text-green-300"
              }`}
            >
              {mode === "data" ? "AI/ML Engineer" : "Cybersecurity Enthusiast"}
            </p>

            {/* LINKS */}
            <div className="mt-4 flex gap-3 text-sm">
              <a
                href="https://github.com/Manikanta-Bojja"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                  mode === "data"
                    ? "border-orange-200 bg-white/40 text-orange-700 hover:bg-white/60"
                    : "border-green-500/30 bg-black/20 text-green-300 hover:bg-black/35"
                }`}
              >
                <GithubIcon />
              </a>

              <a
                href="https://linkedin.com/in/YOUR-LINKEDIN"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                  mode === "data"
                    ? "border-orange-200 bg-white/40 text-orange-700 hover:bg-white/60"
                    : "border-green-500/30 bg-black/20 text-green-300 hover:bg-black/35"
                }`}
              >
                <LinkedinIcon />
              </a>

              <a
                href="mailto:your@email.com"
                aria-label="Email"
                title="Email"
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                  mode === "data"
                    ? "border-orange-200 bg-white/40 text-orange-700 hover:bg-white/60"
                    : "border-green-500/30 bg-black/20 text-green-300 hover:bg-black/35"
                }`}
              >
                <MailIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
