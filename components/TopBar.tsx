"use client";
import { Bell, Search } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function TopBar() {
  return (
    <header className="h-16 border-b border-app bg-app/80 backdrop-blur sticky top-0 z-20">
      <div className="h-full px-6 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            placeholder="Quick search across funding programs, calls, projects..."
            className="w-full bg-panel border border-app rounded-full pl-9 pr-4 py-2 text-sm outline-none focus:border-brand transition"
          />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button className="w-9 h-9 rounded-full border border-app bg-panel hover:bg-panel-2 flex items-center justify-center transition relative">
            <Bell size={16} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent" />
          </button>
          <ThemeToggle />
          <div className="ml-2 flex items-center gap-2 pl-3 border-l border-app">
            <div className="w-8 h-8 rounded-full bg-accent/15 text-accent grid place-items-center text-xs font-semibold">
              CT
            </div>
            <div className="hidden sm:block leading-tight">
              <p className="text-xs font-semibold">CTT</p>
              <p className="text-[10px] text-muted">Workspace</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
