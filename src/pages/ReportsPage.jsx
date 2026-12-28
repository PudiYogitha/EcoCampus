import { useMemo, useState } from "react";
import { ArrowDownUp, ChevronDown, Filter, Search, SlidersHorizontal, X } from "lucide-react";
import PageHeading from "../components/PageHeading.jsx";
import ReportCard from "../components/ReportCard.jsx";
import { useApp } from "../context/AppContext.jsx";

const statuses = ["All statuses", "Pending", "In Progress", "Resolved"];
const categories = ["All categories", "Water", "Electricity", "Waste Management", "Cleanliness", "Other"];

export default function ReportsPage() {
  const { reports } = useApp();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [category, setCategory] = useState("All categories");
  const [sortNewest, setSortNewest] = useState(true);

  const filtered = useMemo(() => reports
    .filter((report) => status === "All statuses" || report.status === status)
    .filter((report) => category === "All categories" || report.category === category)
    .filter((report) => `${report.title} ${report.category} ${report.location} ${report.id}`.toLowerCase().includes(query.toLowerCase().trim()))
    .sort((a, b) => sortNewest ? new Date(b.createdAt) - new Date(a.createdAt) : new Date(a.createdAt) - new Date(b.createdAt)), [reports, status, category, query, sortNewest]);

  const clearFilters = () => { setQuery(""); setStatus("All statuses"); setCategory("All categories"); };
  const hasFilters = query || status !== "All statuses" || category !== "All categories";

  return (
    <div className="reports-page">
      <PageHeading eyebrow="YOUR CAMPUS CONTRIBUTIONS" title="My reports" description="Every report is a little nudge towards a better campus.">
        <div className="report-total"><strong>{reports.length}</strong><span>{reports.length === 1 ? "good thing shared" : "good things shared"}</span></div>
      </PageHeading>
      <section className="reports-toolbar">
        <label className="search-field"><Search size={18} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search reports, places, or IDs…" aria-label="Search reports" />{query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={15} /></button>}</label>
        <div className="filter-control"><Filter size={16} /><select aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)}>{statuses.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={14} /></div>
        <div className="filter-control"><SlidersHorizontal size={16} /><select aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={14} /></div>
        <button type="button" className="sort-button" onClick={() => setSortNewest(!sortNewest)}><ArrowDownUp size={16} /><span>{sortNewest ? "Newest first" : "Oldest first"}</span></button>
      </section>
      <div className="report-results-label"><span>{filtered.length} {filtered.length === 1 ? "report" : "reports"}</span>{hasFilters && <button onClick={clearFilters}>Clear filters <X size={13} /></button>}</div>
      <section className="all-reports-list">{filtered.length ? filtered.map((report) => <ReportCard key={report.id} report={report} />) : <div className="empty-state report-empty"><div className="empty-search"><Search size={22} /></div><h3>No reports found</h3><p>Try adjusting your search or filters to find what you’re looking for.</p>{hasFilters && <button className="button button-outline" onClick={clearFilters}>Clear filters</button>}</div>}</section>
      <p className="reports-end-note">Thanks for making this campus a little more thoughtful. <span>✳</span></p>
    </div>
  );
}
