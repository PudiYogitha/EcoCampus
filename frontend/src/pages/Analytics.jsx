import { useEffect, useState } from "react";
import AnalyticsCharts from "../components/admin/AnalyticsCharts.jsx";
import { getComplaints, isUsingMockData } from "../services/adminService.js";

export default function Analytics() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getComplaints()
      .then((data) => {
        if (active) setComplaints(data);
      })
      .catch((reason) => {
        if (active) setError(reason.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm font-medium text-forest-700">Campus insights</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Analytics
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Understand what is being reported and how issues are progressing.
        </p>
      </div>
      {isUsingMockData && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Demo mode: charts use sample records, not live campus data.
        </div>
      )}
      {error && (
        <div
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {error}
        </div>
      )}
      {loading ? (
        <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center text-sm text-slate-500 shadow-card">
          Loading analytics…
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center text-sm text-slate-500 shadow-card">
          Analytics are unavailable until complaint data can be loaded.
        </div>
      ) : (
        <AnalyticsCharts complaints={complaints} />
      )}
    </div>
  );
}
