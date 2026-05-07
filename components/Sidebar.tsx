"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { Home as HomeIcon, Compass, Layers, ClipboardList, KanbanSquare, HelpCircle } from "lucide-react";

const items = [
  { href: "/", label: "Home", icon: HomeIcon },
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/opportunities", label: "Opportunities", icon: Layers },
  { href: "/applications", label: "Applications", icon: ClipboardList },
  { href: "/management", label: "Management", icon: KanbanSquare },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden md:flex w-60 shrink-0 border-r border-app bg-panel/60 flex-col">
      <div className="h-16 px-5 flex items-center border-b border-app">
        <Link href="/"><Logo /></Link>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {items.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${active ? "text-accent bg-accent-soft font-semibold" : "text-fg/80 hover:text-fg hover:bg-panel-2"}`}
            >
              {active && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-accent" />
              )}
              <Icon size={17} className={active ? "text-accent" : ""} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-app">
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted hover:text-fg hover:bg-panel-2 transition">
          <HelpCircle size={16} /> Help &amp; shortcuts
        </button>
      </div>
    </aside>
  );
}
