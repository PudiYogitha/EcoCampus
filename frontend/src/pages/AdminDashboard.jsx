import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Clock3, Leaf, ListChecks } from "lucide-react";
import { Link } from "react-router-dom";
import { ComplaintDetailsDialog } from "../components/admin/ComplaintTable.jsx";
import StatCard from "../components/admin/StatCard.jsx";
import {
  assignComplaintWorker,
  getComplaints,
  getDashboardStats,
  isUsingMockData,
} from "../services/adminService.js";

const statCards = [
  { title: "Total issues", key: "total", icon: ListChecks, tone: "green" },
  { title: "Pending issues", key: "pending", icon: Clock3, tone: "amber" },
  { title: "In progress", key: "inProgress", icon: Leaf, tone: "blue" },
  { title: "Resolved issues", key: "resolved", icon: CheckCircle2, tone: "emerald" },
];

function getCounts(complaints) {
  return complaints.reduce(
    (counts, complaint) => {
      counts.total += 1;
      if (complaint.status === "Pending") counts.pending += 1;
      if (complaint.status === "In Progress") counts.inProgress += 1;
      if (complaint.status === "Resolved") counts.resolved += 1;
      return counts;
    },
    { total: 0, pending: 0, inProgress: 0, resolved: 0 },
  );
}

function formatDate(value) {
  if (!value) return "Date not provided";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? String(value)
    : new Intl.DateTimeFormat(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(date);
}

const statusStyle = {
  Pending: "bg-amber-50 text-amber-700",
  "In Progress": "bg-sky-50 text-sky-700",
  Resolved: "bg-emerald-50 text-emerald-700",
};

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statsWarning, setStatsWarning] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [assigningWorkerId, setAssigningWorkerId] = useState(null);
  const closeSelectedComplaint = useCallback(
    () => setSelectedComplaint(null),
    [],
  );

  useEffect(() => {
    let active = true;
    async function loadDashboard() {
      setLoading(true);
      setError("");
      const [complaintsResult, statsResult] = await Promise.allSettled([
        getComplaints(),
        getDashboardStats(),
      ]);
      if (!active) return;
      if (complaintsResult.status === "fulfilled") {
        setComplaints(complaintsResult.value);
      } else {
        setError(complaintsResult.reason.message);
      }
      if (statsResult.status === "rejected") {
        setStatsWarning(statsResult.reason.message);
      }
      setLoading(false);
    }
    loadDashboard();
    return () => {
      active = false;
    };
  }, []);

  const counts = useMemo(() => getCounts(complaints), [complaints]);
  const recentComplaints = useMemo(
    () =>
      [...complaints]
        .sort(
          (a, b) =>
            new Date(b.reportedAt ?? b.createdAt ?? 0) -
            new Date(a.reportedAt ?? a.createdAt ?? 0),
        )
        .slice(0, 5),
    [complaints],
  );
  const today = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  async function handleAssignWorker(complaint, worker) {
    const id = complaint.id ?? complaint._id;
    if (!id) throw new Error("This complaint has no ID and cannot be updated.");
    setAssigningWorkerId(id);
    try {
      const updated = await assignComplaintWorker(id, worker);
      const assignedWorker = updated?.assignedWorker ?? worker;
      setComplaints((current) =>
        current.map((item) =>
          String(item.id ?? item._id) === String(id)
            ? { ...item, assignedWorker }
            : item,
        ),
      );
      setSelectedComplaint((current) =>
        current && String(current.id ?? current._id) === String(id)
          ? { ...current, assignedWorker }
          : current,
      );
      return assignedWorker;
    } finally {
      setAssigningWorkerId(null);
    }
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-forest-700">{today}</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Welcome back, Admin
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Here’s what’s happening across your campus.
          </p>
        </div>
        <Link
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-forest-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-800"
          to="/admin/issues"
        >
          Manage issues <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      {isUsingMockData && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Demo mode: showing sample records, not live campus data. Configure{" "}
          <code className="font-semibold">VITE_API_BASE_URL</code> to connect a
          backend.
        </div>
      )}
      {error && <ErrorNotice message={error} />}
      {statsWarning && !error && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {statsWarning} Issue totals below are calculated from the complaint
          records currently loaded.
        </div>
      )}

      <section aria-label="Issue statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <StatCard
            key={card.key}
            icon={card.icon}
            title={card.title}
            tone={card.tone}
            value={loading ? "—" : counts[card.key]}
          />
        ))}
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Recent complaints
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              The latest reports from your campus community
            </p>
          </div>
          <Link
            className="inline-flex items-center gap-1 text-sm font-semibold text-forest-700 hover:text-forest-900"
            to="/admin/issues"
          >
            View all <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">
            Loading recent complaints…
          </div>
        ) : error ? (
          <div className="p-8 text-center text-sm text-slate-500">
            Complaints could not be displayed.
          </div>
        ) : recentComplaints.length === 0 ? (
          <div className="px-6 py-12 text-center text-sm text-slate-500">
            No complaints reported yet.
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left">
                <thead className="bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-6 py-3.5">Complaint</th>
                    <th className="px-6 py-3.5">Category</th>
                    <th className="px-6 py-3.5">Location</th>
                    <th className="px-6 py-3.5">Reported</th>
                    <th className="px-6 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentComplaints.map((complaint) => (
                    <tr className="hover:bg-slate-50/70" key={complaint.id ?? complaint._id}>
                      <td className="px-6 py-4 font-medium text-slate-800">
                        <button
                          className="text-left font-semibold text-forest-700 underline-offset-4 transition hover:text-forest-900 hover:underline"
                          onClick={() => setSelectedComplaint(complaint)}
                          type="button"
                        >
                          <span className="sr-only">View issue details: </span>
                          {complaint.title || "Untitled complaint"}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {complaint.category || "—"}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {complaint.location || "—"}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">
                        {formatDate(complaint.reportedAt ?? complaint.createdAt)}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={complaint.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="divide-y divide-slate-100 md:hidden">
              {recentComplaints.map((complaint) => (
                <article className="space-y-3 p-5" key={complaint.id ?? complaint._id}>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-slate-800">
                      <button
                        className="text-left font-semibold text-forest-700 underline-offset-4 transition hover:text-forest-900 hover:underline"
                        onClick={() => setSelectedComplaint(complaint)}
                        type="button"
                      >
                        <span className="sr-only">View issue details: </span>
                        {complaint.title || "Untitled complaint"}
                      </button>
                    </h3>
                    <StatusBadge status={complaint.status} />
                  </div>
                  <p className="text-sm text-slate-500">
                    {complaint.category || "—"} · {complaint.location || "—"}
                  </p>
                  <p className="text-xs text-slate-400">
                    Reported {formatDate(complaint.reportedAt ?? complaint.createdAt)}
                  </p>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
      {selectedComplaint && (
        <ComplaintDetailsDialog
          key={selectedComplaint.id ?? selectedComplaint._id}
          assigning={
            assigningWorkerId ===
            (selectedComplaint.id ?? selectedComplaint._id)
          }
          complaint={selectedComplaint}
          onAssignWorker={handleAssignWorker}
          onClose={closeSelectedComplaint}
        />
      )}
    </div>
  );
}

function StatusBadge({ status }) {
  return (
    <span
      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${
        statusStyle[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      {status || "Unknown"}
    </span>
  );
}

function ErrorNotice({ message }) {
  return (
    <div
      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
      role="alert"
    >
      {message}
    </div>
  );
}
