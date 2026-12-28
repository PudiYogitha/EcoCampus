import {
  BarChart3,
  ClipboardList,
  LayoutDashboard,
  Leaf,
  LogOut,
  UsersRound,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const navigation = [
  { label: "Dashboard", to: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Manage issues", to: "/admin/issues", icon: ClipboardList },
  { label: "Analytics", to: "/admin/analytics", icon: BarChart3 },
  { label: "Sustainability tips", to: "/admin/suggestions", icon: Leaf },
  { label: "Workers & updates", to: "/admin/workers", icon: UsersRound },
];

export default function AdminSidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <button
          aria-label="Close navigation menu"
          className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        aria-label="Main navigation"
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-forest-900 text-white transition-transform duration-200 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-6">
          <NavLink
            className="flex items-center gap-3"
            to="/admin/dashboard"
            onClick={onClose}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-green-200">
              <Leaf size={22} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-base font-bold tracking-wide">
                EcoCampus
              </span>
              <span className="block text-xs text-green-100/70">
                Admin portal
              </span>
            </span>
          </NavLink>
          <button
            aria-label="Close navigation menu"
            className="rounded-lg p-2 text-green-100 hover:bg-white/10 lg:hidden"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-6">
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-green-100/50">
            Workspace
          </p>
          {navigation.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-green-50/75 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={19} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-3">
          <NavLink
            to="/"
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-green-50/75 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut size={19} aria-hidden="true" />
            Logout
          </NavLink>
          <p className="px-3 pb-2 pt-3 text-xs text-green-100/45">
            Growing a better campus
          </p>
        </div>
      </aside>
    </>
  );
}
