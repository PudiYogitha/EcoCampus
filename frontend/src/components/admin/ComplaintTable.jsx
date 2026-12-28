import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays, MapPin, Search, Tag, X } from "lucide-react";

const categories = [
  "Water Wastage",
  "Electricity Wastage",
  "Waste Management",
  "Green Space Maintenance",
];
const statuses = ["Pending", "In Progress", "Resolved"];
const statusStyles = {
  Pending: "bg-amber-50 text-amber-700 ring-amber-600/10",
  "In Progress": "bg-sky-50 text-sky-700 ring-sky-600/10",
  Resolved: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
};

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? String(value)
    : new Intl.DateTimeFormat(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(date);
}

export default function ComplaintTable({
  complaints,
  onAssignWorker,
  onStatusChange,
  assigningWorkerId,
  updatingId,
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");
  const [status, setStatus] = useState("All statuses");
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const closeSelectedComplaint = useCallback(
    () => setSelectedComplaint(null),
    [],
  );

  const filteredComplaints = useMemo(() => {
    const query = search.trim().toLowerCase();
    return complaints.filter((complaint) => {
      const matchesSearch =
        !query ||
        [complaint.title, complaint.location].some((value) =>
          String(value || "")
            .toLowerCase()
            .includes(query),
        );
      return (
        matchesSearch &&
        (category === "All categories" || complaint.category === category) &&
        (status === "All statuses" || complaint.status === status)
      );
    });
  }, [complaints, search, category, status]);

  return (
    <>
      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card">
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:p-6 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">All complaints</h2>
          <p className="mt-1 text-sm text-slate-500">
            Search, filter, and update reported campus issues.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="relative sm:col-span-1">
            <span className="sr-only">Search title or location</span>
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={17}
              aria-hidden="true"
            />
            <input
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-sm text-slate-700 shadow-sm transition placeholder:text-slate-400 focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-100"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search title or location"
              type="search"
              value={search}
            />
          </label>
          <label>
            <span className="sr-only">Filter by category</span>
            <select
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-100"
              onChange={(event) => setCategory(event.target.value)}
              value={category}
            >
              <option>All categories</option>
              {categories.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Filter by status</span>
            <select
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-100"
              onChange={(event) => setStatus(event.target.value)}
              value={status}
            >
              <option>All statuses</option>
              {statuses.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[1050px] w-full border-collapse text-left">
          <thead className="bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3.5">Complaint</th>
              <th className="px-5 py-3.5">ID</th>
              <th className="px-5 py-3.5">Location</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Reported</th>
              <th className="px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredComplaints.map((complaint) => {
              const id = complaint.id ?? complaint._id;
              return (
                <tr className="align-top transition hover:bg-slate-50/70" key={id}>
                  <td className="max-w-[360px] px-5 py-4">
                    <button
                      className="text-left font-semibold text-forest-700 underline-offset-4 transition hover:text-forest-900 hover:underline"
                      onClick={() => setSelectedComplaint(complaint)}
                      type="button"
                    >
                      <span className="sr-only">View issue details: </span>
                      {complaint.title || "Untitled complaint"}
                    </button>
                    <p className="mt-1 line-clamp-2 text-sm leading-5 text-slate-500">
                      {complaint.description || "No description provided."}
                    </p>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-slate-500">
                    {id || "—"}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {complaint.location || "—"}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {complaint.category || "—"}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-500">
                    {formatDate(complaint.reportedAt ?? complaint.createdAt)}
                  </td>
                  <td className="px-5 py-4">
                    <label className="block">
                      <span className="sr-only">
                        Update status for {complaint.title || id}
                      </span>
                      <select
                        aria-label={`Status for ${complaint.title || id}`}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset disabled:cursor-wait disabled:opacity-60 ${
                          statusStyles[complaint.status] ||
                          "bg-slate-100 text-slate-700 ring-slate-500/10"
                        }`}
                        disabled={!id || updatingId === id}
                        onChange={(event) =>
                          onStatusChange(complaint, event.target.value)
                        }
                        value={statuses.includes(complaint.status) ? complaint.status : "Pending"}
                      >
                        {statuses.map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    </label>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filteredComplaints.length === 0 && (
        <div className="px-6 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-forest-50 text-forest-700">
            <Search size={21} aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-semibold text-slate-800">
            {complaints.length === 0
              ? "No complaints reported yet"
              : "No complaints match these filters"}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            {complaints.length === 0
              ? "New campus reports will appear here."
              : "Try another search or clear a filter."}
          </p>
        </div>
      )}
      <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
        Showing {filteredComplaints.length} of {complaints.length} complaints
      </div>
      </section>
      {selectedComplaint && (
        <ComplaintDetailsDialog
          key={selectedComplaint.id ?? selectedComplaint._id}
          assigning={
            assigningWorkerId ===
            (selectedComplaint.id ?? selectedComplaint._id)
          }
          complaint={selectedComplaint}
          onClose={closeSelectedComplaint}
          onAssignWorker={onAssignWorker}
        />
      )}
    </>
  );
}

export function ComplaintDetailsDialog({
  complaint,
  onClose,
  onAssignWorker,
  assigning,
}) {
  const dialogRef = useRef(null);
  const id = complaint.id ?? complaint._id;
  const imageUrls = getComplaintImageUrls(complaint);
  const [assignedWorker, setAssignedWorker] = useState(
    complaint.assignedWorker || null,
  );
  const [workerName, setWorkerName] = useState(
    complaint.assignedWorker?.name || "",
  );
  const [workerRole, setWorkerRole] = useState(
    complaint.assignedWorker?.role || "",
  );
  const [workerContact, setWorkerContact] = useState(
    complaint.assignedWorker?.contact || "",
  );
  const [assignmentError, setAssignmentError] = useState("");
  const [assignmentNotice, setAssignmentNotice] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      if (dialog?.open) dialog.close();
    };
  }, [onClose]);

  async function handleWorkerSubmit(event) {
    event.preventDefault();
    setAssignmentError("");
    setAssignmentNotice("");
    const worker = {
      name: workerName.trim(),
      role: workerRole.trim(),
      contact: workerContact.trim(),
    };
    if (!worker.name || !worker.role || !worker.contact) {
      setAssignmentError("Enter the worker's name, role, and work contact.");
      return;
    }

    try {
      const savedWorker = await onAssignWorker(complaint, worker);
      setAssignedWorker(savedWorker || worker);
      setWorkerName(savedWorker?.name || worker.name);
      setWorkerRole(savedWorker?.role || worker.role);
      setWorkerContact(savedWorker?.contact || worker.contact);
      setAssignmentNotice("Worker details saved.");
    } catch (error) {
      setAssignmentError(
        error instanceof Error ? error.message : "Unable to save worker details.",
      );
    }
  }

  return (
    <dialog
      aria-describedby="complaint-details-description"
      aria-labelledby="complaint-details-title"
      className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-2xl border-0 bg-white p-0 shadow-2xl backdrop:bg-slate-950/50"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      ref={dialogRef}
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-medium text-slate-500">
              Complaint {id || "—"}
            </p>
            <h2
              className="mt-2 text-xl font-bold tracking-tight text-slate-900"
              id="complaint-details-title"
            >
              {complaint.title || "Untitled complaint"}
            </h2>
          </div>
          <button
            aria-label="Close complaint details"
            className="shrink-0 rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            onClick={onClose}
            type="button"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <dl className="mt-6 grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
          <DetailItem
            icon={Tag}
            label="Category"
            value={complaint.category || "Not specified"}
          />
          <DetailItem
            icon={MapPin}
            label="Location"
            value={complaint.location || "Not specified"}
          />
          <DetailItem
            icon={CalendarDays}
            label="Reported"
            value={formatDate(complaint.reportedAt ?? complaint.createdAt)}
          />
          <div>
            <dt className="text-xs font-medium text-slate-500">Status</dt>
            <dd className="mt-1.5">
              <span
                className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                  statusStyles[complaint.status] ||
                  "bg-slate-100 text-slate-700"
                }`}
              >
                {complaint.status || "Unknown"}
              </span>
            </dd>
          </div>
        </dl>

        <section className="mt-6">
          <h3 className="text-sm font-semibold text-slate-800">
            Assigned worker
          </h3>
          {assignedWorker ? (
            <dl className="mt-3 grid gap-3 rounded-xl border border-slate-100 p-4 sm:grid-cols-3">
              <DetailItem
                icon={Tag}
                label="Name"
                value={assignedWorker.name || "Not specified"}
              />
              <DetailItem
                icon={Tag}
                label="Role / team"
                value={assignedWorker.role || "Not specified"}
              />
              <DetailItem
                icon={MapPin}
                label="Work contact"
                value={assignedWorker.contact || "Not specified"}
              />
            </dl>
          ) : (
            <p className="mt-2 text-sm text-slate-500">
              No worker is assigned to this issue yet.
            </p>
          )}

          <form
            className="mt-4 grid gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-2"
            onSubmit={handleWorkerSubmit}
          >
            <label className="text-xs font-medium text-slate-600">
              Worker name
              <input
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-800 focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-100"
                onChange={(event) => setWorkerName(event.target.value)}
                required
                value={workerName}
              />
            </label>
            <label className="text-xs font-medium text-slate-600">
              Role / team
              <input
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-800 focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-100"
                onChange={(event) => setWorkerRole(event.target.value)}
                required
                value={workerRole}
              />
            </label>
            <label className="text-xs font-medium text-slate-600 sm:col-span-2">
              Work contact (phone or email)
              <input
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-800 focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-100"
                onChange={(event) => setWorkerContact(event.target.value)}
                required
                value={workerContact}
              />
            </label>
            {assignmentError && (
              <p className="text-sm text-red-700 sm:col-span-2" role="alert">
                {assignmentError}
              </p>
            )}
            {assignmentNotice && (
              <p className="text-sm text-emerald-700 sm:col-span-2" role="status">
                {assignmentNotice}
              </p>
            )}
            <button
              className="w-fit rounded-lg bg-forest-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-forest-800 disabled:cursor-wait disabled:opacity-60 sm:col-span-2"
              disabled={assigning}
              type="submit"
            >
              {assigning
                ? "Saving worker…"
                : assignedWorker
                  ? "Update worker details"
                  : "Assign worker"}
            </button>
          </form>
        </section>

        <section className="mt-6">
          <h3 className="text-sm font-semibold text-slate-800">
            Attached image{imageUrls.length === 1 ? "" : "s"}
          </h3>
          {imageUrls.length > 0 ? (
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {imageUrls.map((src, index) => (
                <ComplaintImage
                  key={`${src}-${index}`}
                  src={src}
                  title={complaint.title || "Reported issue"}
                />
              ))}
            </div>
          ) : (
            <p className="mt-2 text-sm text-slate-500">
              No image attached to this report.
            </p>
          )}
        </section>

        <section className="mt-6">
          <h3 className="text-sm font-semibold text-slate-800">Description</h3>
          <p
            className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600"
            id="complaint-details-description"
          >
            {complaint.description || "No description provided."}
          </p>
        </section>
      </div>
    </dialog>
  );
}

function getComplaintImageUrls(complaint) {
  const value = complaint.images ?? complaint.imageUrl ?? complaint.image;
  const images = Array.isArray(value) ? value : [value];

  return images.flatMap((image) => {
    if (typeof image === "string" && image.trim()) return [image];
    if (
      image &&
      typeof image === "object" &&
      typeof image.url === "string" &&
      image.url.trim()
    ) {
      return [image.url];
    }
    return [];
  });
}

function ComplaintImage({ src, title }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <p className="rounded-xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
        This attached image could not be loaded.
      </p>
    );
  }

  return (
    <img
      alt={`Image attached to ${title}`}
      className="max-h-80 w-full rounded-xl bg-slate-50 object-contain"
      loading="lazy"
      onError={() => setFailed(true)}
      src={src}
    />
  );
}

function DetailItem({ icon: Icon, label, value }) {
  return (
    <div>
      <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
        <Icon size={14} aria-hidden="true" />
        {label}
      </dt>
      <dd className="mt-1 text-sm font-medium text-slate-800">{value}</dd>
    </div>
  );
}
