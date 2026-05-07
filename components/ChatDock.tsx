"use client";
import { useState } from "react";
import { Sparkles, ArrowUp, X } from "lucide-react";

export default function ChatDock() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 pl-3 pr-4 py-2.5 rounded-full bg-accent text-white shadow-lg hover:scale-[1.02] transition animate-floatY"
      >
        <Sparkles size={16} />
        <span className="text-sm font-medium">Ask AI consultant</span>
      </button>

      {open && (
        <div className="fixed bottom-5 right-5 z-40 w-[min(92vw,380px)] bg-panel border border-app rounded-2xl shadow-2xl animate-slideIn">
          <div className="flex items-center justify-between px-4 py-3 border-b border-app">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <p className="text-sm font-semibold">AI Funding Consultant</p>
            </div>
            <button onClick={() => setOpen(false)} className="text-muted hover:text-fg">
              <X size={16} />
            </button>
          </div>

          <div className="p-4 text-sm text-muted h-48 overflow-y-auto scrollbar-thin">
            <p>How can I help you today? Try: <em className="text-fg">&quot;Find Horizon Europe calls for clean energy.&quot;</em></p>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setValue(""); }}
            className="p-3 border-t border-app flex items-center gap-2"
          >
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Type your question..."
              className="flex-1 bg-panel-2 border border-app rounded-full px-4 py-2 text-sm outline-none focus:border-brand"
            />
            <button type="submit" className="w-9 h-9 rounded-full bg-accent text-white grid place-items-center hover:bg-brand-dark transition">
              <ArrowUp size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
