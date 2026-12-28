import { ArrowLeft } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import MapPinPicker from "../components/MapPinPicker.jsx";
import PageHeading from "../components/PageHeading.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { useApp } from "../context/AppContext.jsx";

export default function ReportDetailPage() {
  const { reportId } = useParams();
  const { reports } = useApp();
  const report = reports.find((item) => item.id === reportId);

  if (!report) return <Navigate to="/reports" replace />;

  return (
    <div className="report-detail-page">
      <PageHeading
        eyebrow={report.id}
        title={report.title}
        description={report.location}
      >
        <Link className="button button-outline" to="/reports"><ArrowLeft size={15} /> My reports</Link>
      </PageHeading>

      <article className="report-detail-card">
        <div className="report-detail-meta">
          <span>{report.category}</span>
          <span>{new Date(report.createdAt).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" })}</span>
          <StatusBadge status={report.status} />
        </div>
        {report.description && <p className="report-detail-description">{report.description}</p>}
        <MapPinPicker
          key={report.id}
          value={report.coordinates}
          locationName={report.location}
          readOnly
        />
      </article>
    </div>
  );
}
