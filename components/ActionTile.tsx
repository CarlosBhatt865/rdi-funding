import { LucideIcon, ArrowUpRight } from "lucide-react";

export default function ActionTile({
  icon: Icon, title, subtitle,
}: { icon: LucideIcon; title: string; subtitle: string }) {
  return (
    <button className="corner-accent group text-left w-full bg-panel border border-app rounded-xl p-5 hover:-translate-y-0.5 hover:shadow-lg hover:border-brand/40 transition">
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-lg bg-accent-soft text-accent grid place-items-center">
          <Icon size={18} />
        </div>
        <ArrowUpRight size={16} className="text-muted group-hover:text-accent transition" />
      </div>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="text-sm text-muted mt-1">{subtitle}</p>
    </button>
  );
}
