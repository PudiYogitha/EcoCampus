import { ArrowUpRight, Droplets, Lightbulb, MapPin, Recycle, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";

const categoryIcons = {
  Water: Droplets,
  Electricity: Lightbulb,
  "Waste Management": Recycle,
  Cleanliness: Sparkles,
};

export default function ReportCard({ report, compact = false }) {
  const Icon = categoryIcons[report.category] || Sparkles;
  const date = new Date(report.createdAt).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" });
  return (
    <article className={`report-card ${compact ? "report-card-compact" : ""}`}>
      <div className={`report-type-icon category-${report.category.toLowerCase().replaceAll(" ", "-")}`}><Icon size={18} /></div>
      <div className="report-card-main">
        <div className="report-title-line"><h3>{report.title}</h3><span className="report-id">{report.id}</span></div>
        <p className="report-subline"><span>{report.category}</span><i />{report.location}<i />{date}</p>
        {!compact && report.description && <p className="report-description">{report.description}</p>}
        {!compact && report.coordinates && Number.isFinite(report.coordinates.latitude) && Number.isFinite(report.coordinates.longitude) && (
          <a
            className="report-map-link"
            href={`https://www.google.com/maps/search/?api=1&query=${report.coordinates.latitude},${report.coordinates.longitude}`}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={13} /> Open pinned location in Google Maps
          </a>
        )}
      </div>
      <StatusBadge status={report.status} />
      {!compact && <Link className="report-open" to={`/app/reports/${encodeURIComponent(report.id)}`} aria-label={`View ${report.title}`}><ArrowUpRight size={17} /></Link>}
    </article>
  );
}
