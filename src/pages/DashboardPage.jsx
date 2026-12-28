import { ArrowRight, ArrowUpRight, CheckCircle2, CircleDashed, Clock3, Leaf, Plus, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import PageHeading from "../components/PageHeading.jsx";
import ReportCard from "../components/ReportCard.jsx";

export default function DashboardPage() {
  const { user, reports } = useApp();
  const name = user?.name?.split(" ")[0] || "friend";
  const today = new Date().toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).toUpperCase();
  const pending = reports.filter((report) => report.status === "Pending").length;
  const progress = reports.filter((report) => report.status === "In Progress").length;
  const resolved = reports.filter((report) => report.status === "Resolved").length;
  const stats = [
    { label: "Total reports", value: reports.length, icon: Leaf, className: "stat-green", note: "Your campus contributions" },
    { label: "Pending", value: pending, icon: CircleDashed, className: "stat-sand", note: "Being reviewed" },
    { label: "In progress", value: progress, icon: Clock3, className: "stat-blue", note: "Work is underway" },
    { label: "Resolved", value: resolved, icon: CheckCircle2, className: "stat-lime", note: "Good change made" },
  ];

  return (
    <div className="dashboard-page">
      <PageHeading eyebrow={today} title={`Good morning, ${name}.`} description="Here's how your campus is doing today."><Link className="button button-dark" to="/report"><Plus size={17} /> Report an issue</Link></PageHeading>
      <section className="welcome-banner">
        <div className="welcome-copy"><div className="welcome-tag"><span /> YOUR CAMPUS, YOUR COMMUNITY</div><h2>Every good change<br />starts with <em>noticing.</em></h2><p>See something that could be better? Let’s make it happen.</p><Link to="/report" className="welcome-link">Share what you noticed <ArrowRight size={16} /></Link></div>
        <div className="welcome-art"><div className="welcome-sun" /><div className="welcome-hill" /><div className="welcome-building"><span /><span /><span /><span /></div><div className="welcome-plant plant-left"><i /><b /></div><div className="welcome-plant plant-right"><i /><b /></div><div className="welcome-bubble"><TrendingUp size={15} /> Good things grow here</div></div>
      </section>
      <section className="stats-grid" aria-label="Report statistics">{stats.map(({ label, value, icon: Icon, className, note }) => <article className={`stat-card ${className}`} key={label}><div className="stat-top"><span>{label}</span><Icon size={18} /></div><strong>{String(value).padStart(2, "0")}</strong><small>{note}</small></article>)}</section>
      <section className="dashboard-lower">
        <div className="recent-section"><div className="section-title-row"><div><span className="eyebrow">YOUR COMMUNITY ECHOES</span><h2>Recent reports</h2></div><Link className="text-link" to="/reports">All reports <ArrowUpRight size={15} /></Link></div>
          {reports.length ? <div className="recent-list">{reports.slice(0, 3).map((report) => <ReportCard key={report.id} report={report} compact />)}</div> : <div className="empty-state"><Leaf size={22} /><h3>Your first good thing starts here.</h3><p>Report an issue and help your campus grow greener.</p><Link className="text-link" to="/report">Make a report <ArrowRight size={15} /></Link></div>}
        </div>
        <aside className="dashboard-aside"><div className="aside-mini-card"><div className="aside-mini-icon"><Leaf size={18} /></div><span className="eyebrow">A MOMENT FOR THE PLANET</span><h3>One small habit<br />for today.</h3><p>Bring your own cup. Your coffee tastes just as good—and the bin stays a little emptier.</p><Link to="/tips">More little ideas <ArrowRight size={15} /></Link><div className="mini-leaf"><Leaf size={80} /></div></div><div className="dashboard-quote">“The Earth is what we all have in common.”<span>— Wendell Berry</span></div></aside>
      </section>
    </div>
  );
}
