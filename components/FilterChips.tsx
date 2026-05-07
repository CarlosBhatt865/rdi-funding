"use client";
import { useState } from "react";

export default function FilterChips({ options }: { options: string[] }) {
  const [active, setActive] = useState<string>(options[0]);
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const isActive = active === opt;
        return (
          <button
            key={opt}
            onClick={() => setActive(opt)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${isActive ? "bg-accent text-white border-transparent" : "bg-panel text-fg/80 border-app hover:border-brand/40"}`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
