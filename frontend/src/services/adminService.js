import {
  mockComplaints,
  mockSuggestions,
  mockWorkerUpdates,
  mockWorkers,
} from "../data/adminMockData.js";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");
const USE_MOCK_DATA =
  import.meta.env.VITE_ADMIN_USE_MOCK_DATA === "true" || !API_BASE_URL;

let complaints = mockComplaints.map((complaint) => ({ ...complaint }));
let workerUpdates = mockWorkerUpdates.map((update) => ({ ...update }));
let workerDispatches = [];

export const isUsingMockData = USE_MOCK_DATA;

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(
      `Request failed (${response.status}) for ${path}${detail ? `: ${detail}` : ""}`,
    );
  }

  if (response.status === 204) return null;
  return response.json();
}

function formatApiError(error) {
  return error instanceof Error ? error.message : "An unexpected API error occurred.";
}

export async function getComplaints() {
  if (USE_MOCK_DATA) return complaints.map((complaint) => ({ ...complaint }));
  try {
    const data = await request("/api/complaints");
    if (!Array.isArray(data)) {
      throw new Error("The complaints API response must be an array.");
    }
    return data;
  } catch (error) {
    throw new Error(`Unable to load complaints: ${formatApiError(error)}`);
  }
}

export async function getDashboardStats() {
  if (USE_MOCK_DATA) {
    return complaints.reduce(
      (stats, complaint) => {
        stats.total += 1;
        if (complaint.status === "Pending") stats.pending += 1;
        if (complaint.status === "In Progress") stats.inProgress += 1;
        if (complaint.status === "Resolved") stats.resolved += 1;
        return stats;
      },
      { total: 0, pending: 0, inProgress: 0, resolved: 0 },
    );
  }
  try {
    return await request("/api/dashboard/stats");
  } catch (error) {
    throw new Error(`Unable to load dashboard statistics: ${formatApiError(error)}`);
  }
}

export async function updateComplaintStatus(id, status) {
  if (USE_MOCK_DATA) {
    const index = complaints.findIndex(
      (complaint) => String(complaint.id ?? complaint._id) === String(id),
    );
    if (index < 0) throw new Error(`Complaint ${id} was not found.`);
    complaints[index] = { ...complaints[index], status };
    return { ...complaints[index] };
  }
  try {
    return await request(`/api/complaints/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    });
  } catch (error) {
    throw new Error(`Unable to update complaint ${id}: ${formatApiError(error)}`);
  }
}

export async function assignComplaintWorker(id, worker) {
  if (!worker || typeof worker !== "object") {
    throw new Error("Worker details are required.");
  }
  const assignedWorker = {
    ...(typeof worker.id === "string" ? { id: worker.id } : {}),
    name: typeof worker.name === "string" ? worker.name.trim() : "",
    role: typeof worker.role === "string" ? worker.role.trim() : "",
    contact: typeof worker.contact === "string" ? worker.contact.trim() : "",
  };
  if (!assignedWorker.name || !assignedWorker.role || !assignedWorker.contact) {
    throw new Error("Worker name, role, and work contact are required.");
  }

  if (USE_MOCK_DATA) {
    const index = complaints.findIndex(
      (complaint) => String(complaint.id ?? complaint._id) === String(id),
    );
    if (index < 0) throw new Error(`Complaint ${id} was not found.`);
    complaints[index] = { ...complaints[index], assignedWorker };
    return { ...complaints[index] };
  }

  try {
    return await request(`/api/complaints/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify({ assignedWorker }),
    });
  } catch (error) {
    throw new Error(
      `Unable to assign a worker to complaint ${id}: ${formatApiError(error)}`,
    );
  }
}

function requireMockWorkerWorkflow() {
  if (!USE_MOCK_DATA) {
    throw new Error(
      "Worker directory, dispatch, and update APIs are not connected. Use demo mode to preview this workflow.",
    );
  }
}

export async function getWorkers() {
  requireMockWorkerWorkflow();
  return mockWorkers.map((worker) => ({ ...worker }));
}

export async function getWorkerUpdates() {
  requireMockWorkerWorkflow();
  return workerUpdates.map((update) => ({ ...update }));
}

export async function getWorkerDispatches() {
  requireMockWorkerWorkflow();
  return workerDispatches.map((dispatch) => ({ ...dispatch }));
}

export async function sendIssueDetailsToWorker(issueId, workerId) {
  requireMockWorkerWorkflow();
  const issueIndex = complaints.findIndex(
    (complaint) =>
      String(complaint.id ?? complaint._id) === String(issueId),
  );
  if (issueIndex < 0) throw new Error(`Issue ${issueId} was not found.`);

  const worker = mockWorkers.find((item) => item.id === workerId);
  if (!worker) throw new Error("The selected worker was not found.");
  if (complaints[issueIndex].category !== worker.category) {
    throw new Error("The selected worker does not handle this issue category.");
  }

  const assignedWorker = {
    id: worker.id,
    name: worker.name,
    role: worker.role,
    contact: worker.contact,
  };
  const sentAt = new Date().toISOString();
  complaints[issueIndex] = {
    ...complaints[issueIndex],
    assignedWorker,
    assignmentSentAt: sentAt,
  };

  const dispatch = {
    id: `dispatch-${Date.now()}-${workerDispatches.length}`,
    issueId: String(complaints[issueIndex].id ?? complaints[issueIndex]._id),
    issueTitle: complaints[issueIndex].title,
    issueDescription: complaints[issueIndex].description,
    issueLocation: complaints[issueIndex].location,
    category: complaints[issueIndex].category,
    workerId: worker.id,
    workerName: worker.name,
    sentAt,
  };
  workerDispatches = [dispatch, ...workerDispatches];
  return {
    complaint: { ...complaints[issueIndex] },
    dispatch: { ...dispatch },
  };
}

export async function addMockWorkerUpdate({ workerId, issueId, message }) {
  requireMockWorkerWorkflow();
  const worker = mockWorkers.find((item) => item.id === workerId);
  if (!worker) throw new Error("The selected worker was not found.");

  const issue = complaints.find(
    (item) => String(item.id ?? item._id) === String(issueId),
  );
  if (!issue) throw new Error(`Issue ${issueId} was not found.`);
  const assignment = issue.assignedWorker;
  if (
    assignment?.id !== worker.id &&
    assignment?.contact !== worker.contact
  ) {
    throw new Error("This worker is not assigned to the selected issue.");
  }

  const updateMessage =
    typeof message === "string" ? message.trim() : "";
  if (!updateMessage) throw new Error("Enter an update before submitting.");

  const update = {
    id: `update-${Date.now()}-${workerUpdates.length}`,
    workerId: worker.id,
    workerName: worker.name,
    issueId: String(issue.id ?? issue._id),
    issueTitle: issue.title || "Untitled issue",
    message: updateMessage,
    createdAt: new Date().toISOString(),
  };
  workerUpdates = [update, ...workerUpdates];
  return { ...update };
}

export async function getSuggestions() {
  if (USE_MOCK_DATA) return mockSuggestions.map((suggestion) => ({ ...suggestion }));
  try {
    const data = await request("/api/suggestions");
    if (!Array.isArray(data)) {
      throw new Error("The suggestions API response must be an array.");
    }
    return data;
  } catch (error) {
    throw new Error(`Unable to load sustainability suggestions: ${formatApiError(error)}`);
  }
}
