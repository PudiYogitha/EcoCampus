import { Menu } from "lucide-react";

export default function AdminNavbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
          onClick={onMenuClick}
        >
          <Menu size={21} />
        </button>
        <div>
          <p className="text-sm font-semibold text-slate-800">Admin workspace</p>
          <p className="hidden text-xs text-slate-500 sm:block">
            Campus sustainability management
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-slate-800">Campus Admin</p>
          <p className="text-xs text-slate-500">Administrator</p>
        </div>
        <div
          aria-label="Campus Admin profile"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-100 text-sm font-bold text-forest-800 ring-2 ring-white"
        >
          CA
        </div>
      </div>
    </header>
  );
}
