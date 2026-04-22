import type { Mode } from "../types/portfolio";

interface ContactProps {
  mode: Mode;
}

export default function Contact({ mode }: ContactProps) {
  return (
    <section
      id="contact"
      className={`relative overflow-hidden rounded-3xl border p-6 md:p-10 ${
        mode === "data"
          ? "border-orange-200/70 bg-white"
          : "border-green-500/20 bg-black"
      }`}
    >
      <h2
        className={`pointer-events-none relative z-10 text-5xl font-black uppercase leading-none tracking-tight md:text-8xl ${
          mode === "data" ? "text-orange-500" : "text-white"
        }`}
      >
        Let&apos;s Work
      </h2>

      <p
        className={`pointer-events-none absolute top-20 left-6 text-5xl font-black uppercase tracking-tight md:top-24 md:left-10 md:text-8xl ${
          mode === "data" ? "text-orange-100" : "text-white/[0.07]"
        }`}
      >
        Together
      </p>

      <div className="relative z-10 pt-28 md:pt-36">
        <form className="space-y-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="contact-name"
                className={`text-sm ${mode === "data" ? "text-slate-700" : "text-slate-300"}`}
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder="Your Name"
                className={`w-full rounded-xl border px-5 py-4 text-base outline-none transition-colors ${
                  mode === "data"
                    ? "border-orange-200 bg-orange-50/60 text-slate-900 placeholder:text-slate-500 focus:border-orange-400"
                    : "border-white/10 bg-white/[0.12] text-white placeholder:text-slate-400 focus:border-green-400/60"
                }`}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-email"
                className={`text-sm ${mode === "data" ? "text-slate-700" : "text-slate-300"}`}
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="Your@email.com"
                className={`w-full rounded-xl border px-5 py-4 text-base outline-none transition-colors ${
                  mode === "data"
                    ? "border-orange-200 bg-orange-50/60 text-slate-900 placeholder:text-slate-500 focus:border-orange-400"
                    : "border-white/10 bg-white/[0.12] text-white placeholder:text-slate-400 focus:border-green-400/60"
                }`}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-message"
              className={`text-sm ${mode === "data" ? "text-slate-700" : "text-slate-300"}`}
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={7}
              placeholder="Tell me about your project, idea, or opportunity"
              className={`w-full resize-none rounded-xl border px-5 py-4 text-base outline-none transition-colors ${
                mode === "data"
                  ? "border-orange-200 bg-orange-50/60 text-slate-900 placeholder:text-slate-500 focus:border-orange-400"
                  : "border-white/10 bg-white/[0.12] text-white placeholder:text-slate-400 focus:border-green-400/60"
              }`}
            />
          </div>

          <button
            type="submit"
            className={`w-full rounded-xl px-5 py-4 text-xl font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
              mode === "data"
                ? "bg-orange-500 text-white hover:bg-orange-600"
                : "bg-green-500 text-black hover:bg-green-400"
            }`}
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
