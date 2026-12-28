import { useEffect, useState } from "react";
import ComplaintTable from "../components/admin/ComplaintTable.jsx";
import {
  assignComplaintWorker,
  getComplaints,
  isUsingMockData,
  updateComplaintStatus,
} from "../services/adminService.js";

export default function ManageIssues() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [assigningWorkerId, setAssigningWorkerId] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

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

  async function handleStatusChange(complaint, status) {
    const id = complaint.id ?? complaint._id;
    setError("");
    setNotice("");
    setUpdatingId(id);
    try {
      const updated = await updateComplaintStatus(id, status);
      setComplaints((current) =>
        current.map((item) =>
          String(item.id ?? item._id) === String(id)
            ? { ...item, ...updated, status: updated?.status || status }
            : item,
        ),
      );
      setNotice(`Complaint ${id} updated to ${status}.`);
    } catch (reason) {
      setError(reason.message);
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleAssignWorker(complaint, worker) {
    const id = complaint.id ?? complaint._id;
    setError("");
    setNotice("");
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
      setNotice(`Worker details saved for complaint ${id}.`);
      return assignedWorker;
    } catch (reason) {
      setError(reason.message);
      throw reason;
    } finally {
      setAssigningWorkerId(null);
    }
  }

  return (
    <div className="space-y-7">
      <PageHeader />
      {isUsingMockData && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Demo mode: status changes and worker assignments update local sample
          data only.
        </div>
      )}
      {error && <Notice message={error} type="error" />}
      {notice && <Notice message={notice} type="success" />}
      {loading ? (
        <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center text-sm text-slate-500 shadow-card">
          Loading complaints…
        </div>
      ) : error && complaints.length === 0 ? (
        <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center text-sm text-slate-500 shadow-card">
          Complaint records could not be loaded.
        </div>
      ) : (
        <ComplaintTable
          complaints={complaints}
          onAssignWorker={handleAssignWorker}
          onStatusChange={handleStatusChange}
          assigningWorkerId={assigningWorkerId}
          updatingId={updatingId}
        />
      )}
    </div>
  );
}

function PageHeader() {
  return (
    <div>
      <p className="text-sm font-medium text-forest-700">Campus reports</p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Manage issues
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Review reports and keep the campus community informed.
      </p>
    </div>
  );
}

function Notice({ message, type }) {
  const success = type === "success";
  return (
    <div
      className={`rounded-xl border px-4 py-3 text-sm ${
        success
          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border-red-200 bg-red-50 text-red-800"
      }`}
      role={success ? "status" : "alert"}
    >
      {message}
    </div>
  );
}
