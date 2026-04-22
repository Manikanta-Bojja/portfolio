import type { Dispatch, SetStateAction } from "react";
import type { Mode } from "../types/portfolio";

interface NavbarProps {
  mode: Mode;
  setMode: Dispatch<SetStateAction<Mode>>;
}

export default function Navbar({ mode, setMode }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 border-b backdrop-blur-md bg-white/70 dark:bg-black/50">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 md:px-10 lg:px-16">

    {/* LEFT: NAME */}
    <h1 className="font-semibold text-lg tracking-tight">
      Manikanta
    </h1>

    {/* RIGHT: TOGGLE */}
    <div className="flex items-center">
      <div className="glass-radio-group">
        
        <input
          type="radio"
          id="mode-data"
          name="mode"
          checked={mode === "data"}
          onChange={() => setMode("data")}
        />
        <label htmlFor="mode-data">Data</label>

        <input
          type="radio"
          id="mode-cyber"
          name="mode"
          checked={mode === "cyber"}
          onChange={() => setMode("cyber")}
        />
        <label htmlFor="mode-cyber">Cyber</label>

        <div className="glass-glider"></div>
      </div>
    </div>

  </div>
</nav>
  );
}