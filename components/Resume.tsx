import type { Mode } from "../types/portfolio";

interface ResumeProps {
  mode: Mode;
}

function ResumeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z" />
      <path d="M14 2v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
    </svg>
  );
}

export default function Resume({ mode }: ResumeProps) {
  const resume =
    mode === "data"
      ? "/Bojja_Manikanta_Data.pdf"
      : "/Bojja_Manikanta_cyber.pdf";

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <a
        href={resume}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Resume"
        className={`group inline-flex items-center overflow-hidden rounded-full border backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 ${
          mode === "data"
            ? "border-orange-200 bg-white/92 text-slate-900 shadow-[0_10px_24px_rgba(249,115,22,0.16)] hover:border-orange-300 hover:shadow-[0_14px_32px_rgba(249,115,22,0.22)]"
            : "border-green-500/25 bg-black/72 text-white shadow-[0_10px_24px_rgba(34,197,94,0.18)] hover:border-green-400/55 hover:shadow-[0_14px_32px_rgba(34,197,94,0.26)]"
        }`}
      >
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-full ${
            mode === "data"
              ? "bg-orange-100 text-orange-700"
              : "bg-green-500/15 text-green-300"
          }`}
        >
          <ResumeIcon />
        </span>

        <span
          className={`max-w-0 overflow-hidden whitespace-nowrap pr-0 text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-24 group-hover:pr-4 group-hover:opacity-100 ${
            mode === "data" ? "text-slate-800" : "text-green-200"
          }`}
        >
          Resume
        </span>
      </a>
    </div>
  );
}