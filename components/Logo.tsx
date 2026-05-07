export default function Logo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className="flex items-center gap-2 select-none">
      <div className="w-8 h-8 rounded-md bg-accent text-white grid place-items-center font-display font-bold">
        R
      </div>
      {!collapsed && (
        <div className="leading-tight">
          <p className="font-display font-bold text-[15px]">R&amp;D&amp;I</p>
          <p className="text-[11px] text-muted -mt-0.5 tracking-wide uppercase">Funding</p>
        </div>
      )}
    </div>
  );
}
