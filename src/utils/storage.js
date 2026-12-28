const KEYS = {
  user: "echo-campus-user",
  reports: "echo-campus-reports",
  profiles: "echo-campus-profiles",
};

export const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem(KEYS.user) || "null");
  } catch {
    return null;
  }
};

export const writeUser = (user) => localStorage.setItem(KEYS.user, JSON.stringify(user));
export const clearUser = () => localStorage.removeItem(KEYS.user);

export const readProfile = (email) => {
  try {
    const profiles = JSON.parse(localStorage.getItem(KEYS.profiles) || "{}");
    return profiles[email.trim().toLowerCase()] || null;
  } catch {
    return null;
  }
};

export const writeProfile = (user) => {
  const profiles = JSON.parse(localStorage.getItem(KEYS.profiles) || "{}");
  profiles[user.email.trim().toLowerCase()] = { name: user.name, role: user.role };
  localStorage.setItem(KEYS.profiles, JSON.stringify(profiles));
};

const seedReports = [
  {
    id: "EC-1048",
    ownerEmail: "student@echocampus.edu",
    title: "Leaking tap near the library",
    category: "Water",
    location: "Central Library, 1st floor",
    description: "The tap beside the study room has been dripping since yesterday.",
    status: "In Progress",
    createdAt: "2026-03-16T10:20:00.000Z",
  },
  {
    id: "EC-1032",
    ownerEmail: "student@echocampus.edu",
    title: "Overflowing recycling station",
    category: "Waste Management",
    location: "Student Centre",
    description: "The mixed recycling bins are full and need to be collected.",
    status: "Pending",
    createdAt: "2026-03-12T08:30:00.000Z",
  },
  {
    id: "EC-0991",
    ownerEmail: "student@echocampus.edu",
    title: "Lights left on in empty classroom",
    category: "Electricity",
    location: "North Hall, Room 204",
    description: "The lights stay on in this classroom overnight.",
    status: "Resolved",
    createdAt: "2026-03-05T14:00:00.000Z",
  },
];

export const readReports = () => {
  try {
    const stored = localStorage.getItem(KEYS.reports);
    if (stored) {
      const reports = JSON.parse(stored);
      const seedIds = new Set(seedReports.map((report) => report.id));
      const normalized = reports.map((report) => (
        !report.ownerEmail && seedIds.has(report.id)
          ? { ...report, ownerEmail: "student@echocampus.edu" }
          : report
      ));
      if (normalized.some((report, index) => report !== reports[index])) {
        localStorage.setItem(KEYS.reports, JSON.stringify(normalized));
      }
      return normalized;
    }
    localStorage.setItem(KEYS.reports, JSON.stringify(seedReports));
    return seedReports;
  } catch {
    return seedReports;
  }
};

export const writeReports = (reports) => localStorage.setItem(KEYS.reports, JSON.stringify(reports));
