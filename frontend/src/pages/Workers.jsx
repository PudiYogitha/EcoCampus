import { useEffect, useMemo, useState } from "react";
import {
  ClipboardList,
  Inbox,
  MapPin,
  MessageSquareText,
  Send,
  UsersRound,
} from "lucide-react";
import {
  addMockWorkerUpdate,
  getComplaints,
  getWorkerDispatches,
  getWorkerUpdates,
  getWorkers,
  isUsingMockData,
  sendIssueDetailsToWorker,
} from "../services/adminService.js";

const categories = [
  "Water Wastage",
  "Electricity Wastage",
  "Waste Management",
  "Green Space Maintenance",
];

function getIssueId(issue) {
  return String(issue.id ?? issue._id);
}

function workerOwnsIssue(worker, issue) {
  return (
    issue.assignedWorker?.id === worker.id ||
    issue.assignedWorker?.contact === worker.contact
  );
}

function formatDateTime(value) {
  if (!value) return "Date not provided";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? String(value)
    : new Intl.DateTimeFormat(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }).format(date);
}

export default function Workers() {
  const [complaints, setComplaints] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [updates, setUpdates] = useState([]);
  const [dispatches, setDispatches] = useState([]);
  const [selectedIssueByWorker, setSelectedIssueByWorker] = useState({});
  const [updateWorkerId, setUpdateWorkerId] = useState("");
  const [updateIssueId, setUpdateIssueId] = useState("");
  const [updateMessage, setUpdateMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sendingWorkerId, setSendingWorkerId] = useState(null);
  const [submittingUpdate, setSubmittingUpdate] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;

    async function loadWorkerWorkspace() {
      if (!isUsingMockData) {
        setError(
          "Worker directory, assignment delivery, and worker update APIs are not connected. Enable demo mode to preview this workflow.",
        );
        setLoading(false);
        return;
      }

      try {
        const [issueData, workerData, updateData, dispatchData] =
          await Promise.all([
            getComplaints(),
            getWorkers(),
            getWorkerUpdates(),
            getWorkerDispatches(),
          ]);
        if (!active) return;

        setComplaints(issueData);
        setWorkers(workerData);
        setUpdates(updateData);
        setDispatches(dispatchData);
        const firstAssignedWorker = workerData.find((worker) =>
          issueData.some((issue) => workerOwnsIssue(worker, issue)),
        );
        if (firstAssignedWorker) {
          setUpdateWorkerId(firstAssignedWorker.id);
          const firstIssue = issueData.find((issue) =>
            workerOwnsIssue(firstAssignedWorker, issue),
          );
          if (firstIssue) setUpdateIssueId(getIssueId(firstIssue));
        }
      } catch (reason) {
        if (active) {
          setError(
            reason instanceof Error
              ? reason.message
              : "Unable to load the worker workspace.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadWorkerWorkspace();
    return () => {
      active = false;
    };
  }, []);

  const assignedWorkers = useMemo(
    () =>
      workers.filter((worker) =>
        complaints.some((issue) => workerOwnsIssue(worker, issue)),
      ),
    [workers, complaints],
  );
  const selectedUpdateWorker = workers.find(
    (worker) => worker.id === updateWorkerId,
  );
  const issuesForUpdateWorker = selectedUpdateWorker
    ? complaints.filter((issue) => workerOwnsIssue(selectedUpdateWorker, issue))
    : [];

  async function handleSendDetails(worker) {
    const issueId = selectedIssueByWorker[worker.id];
    if (!issueId) {
      setError("Select an issue before sending its details.");
      return;
    }

    setError("");
    setNotice("");
    setSendingWorkerId(worker.id);
    try {
      const { complaint, dispatch } = await sendIssueDetailsToWorker(
        issueId,
        worker.id,
      );
      setComplaints((current) =>
        current.map((issue) =>
          getIssueId(issue) === getIssueId(complaint) ? complaint : issue,
        ),
      );
      setDispatches((current) => [dispatch, ...current]);
      setNotice(`Issue details sent to ${worker.name}.`);
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Unable to send issue details.",
      );
    } finally {
      setSendingWorkerId(null);
    }
  }

  async function handleWorkerUpdate(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    setSubmittingUpdate(true);
    try {
      const update = await addMockWorkerUpdate({
        workerId: updateWorkerId,
        issueId: updateIssueId,
        message: updateMessage,
      });
      setUpdates((current) => [update, ...current]);
      setUpdateMessage("");
      setNotice("Worker update received.");
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Unable to receive the worker update.",
      );
    } finally {
      setSubmittingUpdate(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-forest-700">Campus operations</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Workers &amp; updates
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Find workers by issue category, send them issue details, and review
          their progress updates.
        </p>
      </div>

      {isUsingMockData && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Demo workflow: assignments and replies stay in memory and reset on
          refresh. No real messages are sent.
        </div>
      )}
      {error && <Notice message={error} type="error" />}
      {notice && <Notice message={notice} type="success" />}

      {loading ? (
        <PanelMessage>Loading workers and issue updates…</PanelMessage>
      ) : error && workers.length === 0 ? (
        <PanelMessage>{error}</PanelMessage>
      ) : (
        <>
          <section className="space-y-5">
            <SectionHeading
              icon={UsersRound}
              title="Workers by issue category"
              description="Assign a category-matched issue and send its details to a worker."
            />
            <div className="grid gap-5 xl:grid-cols-2">
              {categories.map((category) => {
                const categoryWorkers = workers.filter(
                  (worker) => worker.category === category,
                );
                return (
                  <section
                    className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card sm:p-6"
                    key={category}
                  >
                    <h2 className="font-semibold text-slate-900">{category}</h2>
                    <div className="mt-4 space-y-4">
                      {categoryWorkers.length === 0 ? (
                        <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                          No workers are listed for this category.
                        </p>
                      ) : (
                        categoryWorkers.map((worker) => {
                          const workerIssues = complaints.filter((issue) =>
                            workerOwnsIssue(worker, issue),
                          );
                          const categoryIssues = complaints.filter(
                            (issue) => issue.category === category,
                          );
                          return (
                            <article
                              className="rounded-xl border border-slate-100 p-4"
                              key={worker.id}
                            >
                              <div className="flex items-start gap-3">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-50 text-forest-700">
                                  <UsersRound size={18} aria-hidden="true" />
                                </span>
                                <div className="min-w-0 flex-1">
                                  <h3 className="font-semibold text-slate-800">
                                    {worker.name}
                                  </h3>
                                  <p className="mt-0.5 text-sm text-slate-500">
                                    {worker.role}
                                  </p>
                                  <p className="mt-1 break-all text-sm text-forest-700">
                                    {worker.contact}
                                  </p>
                                </div>
                              </div>

                              <div className="mt-4 rounded-lg bg-slate-50 p-3">
                                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                  Assigned issues ({workerIssues.length})
                                </p>
                                {workerIssues.length > 0 ? (
                                  <ul className="mt-2 space-y-1.5">
                                    {workerIssues.map((issue) => (
                                      <li
                                        className="text-sm text-slate-700"
                                        key={getIssueId(issue)}
                                      >
                                        {issue.title || "Untitled issue"}
                                      </li>
                                    ))}
                                  </ul>
                                ) : (
                                  <p className="mt-2 text-sm text-slate-500">
                                    No issues assigned yet.
                                  </p>
                                )}
                              </div>

                              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                                <label className="min-w-0 flex-1">
                                  <span className="sr-only">
                                    Choose an issue for {worker.name}
                                  </span>
                                  <select
                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-100"
                                    onChange={(event) =>
                                      setSelectedIssueByWorker((current) => ({
                                        ...current,
                                        [worker.id]: event.target.value,
                                      }))
                                    }
                                    value={selectedIssueByWorker[worker.id] || ""}
                                  >
                                    <option value="">Select an issue…</option>
                                    {categoryIssues.map((issue) => (
                                      <option
                                        key={getIssueId(issue)}
                                        value={getIssueId(issue)}
                                      >
                                        {issue.title || getIssueId(issue)}
                                      </option>
                                    ))}
                                  </select>
                                </label>
                                <button
                                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-forest-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-forest-800 disabled:cursor-not-allowed disabled:opacity-50"
                                  disabled={
                                    !selectedIssueByWorker[worker.id] ||
                                    sendingWorkerId === worker.id
                                  }
                                  onClick={() => handleSendDetails(worker)}
                                  type="button"
                                >
                                  <Send size={15} aria-hidden="true" />
                                  {sendingWorkerId === worker.id
                                    ? "Sending…"
                                    : "Send issue details"}
                                </button>
                              </div>
                            </article>
                          );
                        })
                      )}
                    </div>
                  </section>
                );
              })}
            </div>
          </section>

          <section className="grid gap-5 xl:grid-cols-2">
            <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card sm:p-6">
              <SectionHeading
                icon={Send}
                title="Sent issue details"
                description="Demo handoffs made to workers during this session."
              />
              {dispatches.length === 0 ? (
                <EmptyList>No issue details have been sent yet.</EmptyList>
              ) : (
                <div className="mt-4 space-y-3">
                  {dispatches.map((dispatch) => (
                    <article
                      className="rounded-xl border border-slate-100 p-4"
                      key={dispatch.id}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h3 className="font-semibold text-slate-800">
                          {dispatch.issueTitle || "Untitled issue"}
                        </h3>
                        <span className="rounded-full bg-forest-50 px-2.5 py-1 text-xs font-medium text-forest-700">
                          Sent
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-500">
                        To {dispatch.workerName} · {dispatch.category}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {dispatch.issueDescription || "No description provided."}
                      </p>
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                        <MapPin size={13} aria-hidden="true" />
                        {dispatch.issueLocation || "Location not provided"}
                      </p>
                      <p className="mt-2 text-xs text-slate-400">
                        Sent {formatDateTime(dispatch.sentAt)}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card sm:p-6">
              <SectionHeading
                icon={Inbox}
                title="Updates from workers"
                description="Recent progress notes received from assigned workers."
              />
              {updates.length === 0 ? (
                <EmptyList>No worker updates have been received yet.</EmptyList>
              ) : (
                <div className="mt-4 space-y-3">
                  {updates.map((update) => (
                    <article
                      className="rounded-xl border border-slate-100 p-4"
                      key={update.id}
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-700">
                          <MessageSquareText size={17} aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <h3 className="font-semibold text-slate-800">
                              {update.workerName}
                            </h3>
                            <time className="text-xs text-slate-400">
                              {formatDateTime(update.createdAt)}
                            </time>
                          </div>
                          <p className="mt-1 text-xs font-medium text-forest-700">
                            {update.issueId} · {update.issueTitle}
                          </p>
                          <p className="mt-2 text-sm leading-6 text-slate-600">
                            {update.message}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </section>

          <section className="rounded-2xl border border-dashed border-slate-200 bg-white p-5 sm:p-6">
            <SectionHeading
              icon={MessageSquareText}
              title="Worker update simulator"
              description="Submit a demo reply as an assigned worker to verify the admin inbox."
            />
            <form
              className="mt-4 grid gap-3 md:grid-cols-2"
              onSubmit={handleWorkerUpdate}
            >
              <label className="text-sm font-medium text-slate-700">
                Worker
                <select
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-700 focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-100"
                  onChange={(event) => {
                    const workerId = event.target.value;
                    const worker = workers.find((item) => item.id === workerId);
                    const firstIssue = complaints.find(
                      (issue) => worker && workerOwnsIssue(worker, issue),
                    );
                    setUpdateWorkerId(workerId);
                    setUpdateIssueId(firstIssue ? getIssueId(firstIssue) : "");
                  }}
                  required
                  value={updateWorkerId}
                >
                  {assignedWorkers.map((worker) => (
                    <option key={worker.id} value={worker.id}>
                      {worker.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium text-slate-700">
                Assigned issue
                <select
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-700 focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-100"
                  onChange={(event) => setUpdateIssueId(event.target.value)}
                  required
                  value={updateIssueId}
                >
                  {issuesForUpdateWorker.map((issue) => (
                    <option key={getIssueId(issue)} value={getIssueId(issue)}>
                      {issue.title || getIssueId(issue)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium text-slate-700 md:col-span-2">
                Progress update
                <textarea
                  className="mt-1.5 min-h-24 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-700 focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-100"
                  onChange={(event) => setUpdateMessage(event.target.value)}
                  placeholder="Describe the work completed or next steps…"
                  required
                  value={updateMessage}
                />
              </label>
              <button
                className="inline-flex w-fit items-center gap-2 rounded-lg border border-forest-700 px-4 py-2 text-sm font-semibold text-forest-800 transition hover:bg-forest-50 disabled:cursor-not-allowed disabled:opacity-50 md:col-span-2"
                disabled={
                  submittingUpdate ||
                  assignedWorkers.length === 0 ||
                  issuesForUpdateWorker.length === 0
                }
                type="submit"
              >
                <MessageSquareText size={16} aria-hidden="true" />
                {submittingUpdate ? "Submitting…" : "Submit demo update"}
              </button>
            </form>
          </section>
        </>
      )}
    </div>
  );
}

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
        <Icon size={19} aria-hidden="true" />
      </span>
      <div>
        <h2 className="font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function EmptyList({ children }) {
  return (
    <p className="mt-4 rounded-xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
      {children}
    </p>
  );
}

function PanelMessage({ children }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-10 text-center text-sm text-slate-500 shadow-card">
      {children}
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
