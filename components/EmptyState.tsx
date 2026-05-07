import { ReactNode } from "react";

export default function EmptyState({
  title, description, action,
}: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="bg-panel border border-app rounded-2xl p-10 flex flex-col items-center text-center">
      <svg width="120" height="84" viewBox="0 0 120 84" fill="none" aria-hidden>
        <rect x="8" y="14" width="104" height="56" rx="10" stroke="currentColor" strokeOpacity=".2" strokeWidth="1.5" />
        <rect x="20" y="26" width="50" height="6" rx="3" fill="currentColor" fillOpacity=".15" />
        <rect x="20" y="38" width="80" height="4" rx="2" fill="currentColor" fillOpacity=".10" />
        <rect x="20" y="48" width="60" height="4" rx="2" fill="currentColor" fillOpacity=".10" />
        <circle cx="96" cy="60" r="14" stroke="var(--accent)" strokeWidth="2" />
        <path d="M104 68l6 6" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <h3 className="mt-6 text-lg font-semibold">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-muted">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
