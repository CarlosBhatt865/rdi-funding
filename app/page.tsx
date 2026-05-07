import PageShell from "@/components/PageShell";
import ActionTile from "@/components/ActionTile";
import { TrendingUp, Plus, Search, FolderKanban, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <PageShell
      eyebrow="Welcome back"
      title="Your R&D&I funding command center."
      description="Discover, apply and track Research, Development & Innovation funding from a single dashboard powered by an AI consultant."
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 bg-panel border border-app rounded-2xl p-7 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-accent-soft blur-2xl" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent bg-accent-soft px-3 py-1 rounded-full">
              <Sparkles size={13} /> AI Consultant ready
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold mt-4 leading-snug">
              Tell me what you&apos;re building. <br />
              I&apos;ll find the funding that fits.
            </h2>
            <p className="text-muted mt-3 max-w-lg text-sm">
              From Horizon Europe to national R&amp;D incentives - get matches tailored to your projects in seconds.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
              <ActionTile icon={TrendingUp} title="Tailored matches" subtitle="See programs picked for you" />
              <ActionTile icon={Plus} title="Update agent" subtitle="Refresh your project profile" />
              <ActionTile icon={Search} title="Browse opportunities" subtitle="Explore the full catalog" />
              <ActionTile icon={FolderKanban} title="Manage projects" subtitle="Track approvals & reports" />
            </div>
          </div>
        </section>

        <aside className="bg-panel border border-app rounded-2xl p-6 flex flex-col gap-4">
          <h3 className="font-display font-bold text-lg">Snapshot</h3>
          {[
            { k: "Active matches", v: "0" },
            { k: "Open applications", v: "0" },
            { k: "Approved projects", v: "0" },
            { k: "Upcoming deadlines", v: "0" },
          ].map((s) => (
            <div key={s.k} className="flex items-baseline justify-between border-b border-app pb-3 last:border-0">
              <span className="text-sm text-muted">{s.k}</span>
              <span className="font-display text-2xl font-bold">{s.v}</span>
            </div>
          ))}
          <div className="mt-2 p-4 rounded-xl bg-accent-soft border border-brand/20">
            <p className="text-xs uppercase tracking-wider text-accent font-semibold">Tip</p>
            <p className="text-sm mt-1">Add a project profile to unlock relevant matches across all programs.</p>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
