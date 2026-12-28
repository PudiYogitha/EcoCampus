import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { ArrowUpRight, House, Leaf, LogOut, Menu, Plus, Search, Sprout, X } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import Brand from "./Brand.jsx";

const links = [
  { to: "/app/dashboard", label: "Overview", icon: House },
  { to: "/app/reports", label: "My reports", icon: Search },
  { to: "/app/tips", label: "Sustainability tips", icon: Sprout },
];

export default function AppShell() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, signOut } = useApp();
  const navigate = useNavigate();

  const logout = () => {
    signOut();
    navigate("/");
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-top">
          <Brand />
          <button className="icon-button mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={20} /></button>
        </div>
        <div className="workspace-label">CAMPUS COMMUNITY</div>
        <nav className="side-nav" aria-label="Main navigation">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `side-link ${isActive ? "active" : ""}`} onClick={() => setMenuOpen(false)}>
              <Icon size={18} strokeWidth={1.8} />{label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-promo">
          <div className="promo-icon"><Leaf size={18} /></div>
          <p>Small actions make a big difference.</p>
          <span>Every report helps us grow greener.</span>
          <a href="/app/tips">Explore tips <ArrowUpRight size={14} /></a>
          <div className="promo-orbit orbit-one" /><div className="promo-orbit orbit-two" />
        </div>
        <div className="sidebar-bottom">
          <button className="profile-button" onClick={logout}>
            <span className="avatar">{(user?.name || "S").slice(0, 1).toUpperCase()}</span>
            <span className="profile-meta"><strong>{user?.name || "Student"}</strong><small>{user?.role || "Student"} account</small></span>
            <LogOut size={16} className="logout-icon" />
          </button>
        </div>
      </aside>
      {menuOpen && <button className="sidebar-scrim" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}
      <main className="main-area">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={21} /></button>
          <div className="breadcrumb"><span>Campus portal</span><span className="breadcrumb-dot">/</span><strong>Student space</strong></div>
          <div className="topbar-actions"><span className="campus-status"><span /> Campus is looking greener</span><button className="topbar-avatar" onClick={logout} title="Sign out">{(user?.name || "S").slice(0, 1).toUpperCase()}</button></div>
        </header>
        <div className="page-content"><Outlet /></div>
        <footer className="app-footer"><span>Made for a greener campus <Leaf size={13} /></span><span>Echo Campus · Student portal</span></footer>
      </main>
      <NavLink to="/app/report" className="mobile-report-fab" aria-label="Report a campus issue"><Plus size={22} /></NavLink>
    </div>
  );
}
