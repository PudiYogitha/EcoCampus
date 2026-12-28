import { mockComplaints, mockSuggestions } from "../data/adminMockData.js";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");
const USE_MOCK_DATA =
  import.meta.env.VITE_ADMIN_USE_MOCK_DATA === "true" || !API_BASE_URL;

let complaints = mockComplaints.map((complaint) => ({ ...complaint }));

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
