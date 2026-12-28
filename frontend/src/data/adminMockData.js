export const mockComplaints = [
  {
    id: "EC-1048",
    title: "Leaking tap outside the science labs",
    description: "The outdoor tap continues to drip after it is turned off.",
    location: "Science Block, ground floor",
    category: "Water Wastage",
    status: "Pending",
    reportedAt: "2026-03-18T09:30:00.000Z",
    assignedWorker: {
      name: "Riley Morgan",
      role: "Facilities Technician",
      contact: "riley.morgan@ecocampus.example",
    },
  },
  {
    id: "EC-1047",
    title: "Lights left on in empty lecture hall",
    description: "The lecture hall lights were on well after classes ended.",
    location: "North Lecture Hall",
    category: "Electricity Wastage",
    status: "In Progress",
    reportedAt: "2026-03-17T14:10:00.000Z",
    assignedWorker: {
      name: "Jordan Lee",
      role: "Electrical Technician",
      contact: "jordan.lee@ecocampus.example",
    },
  },
  {
    id: "EC-1046",
    title: "Recycling bins need clear labels",
    description: "Students are mixing recyclable and general waste.",
    location: "Student Centre",
    category: "Waste Management",
    status: "Resolved",
    reportedAt: "2026-03-16T11:00:00.000Z",
    resolvedAt: "2026-03-17T15:00:00.000Z",
  },
  {
    id: "EC-1045",
    title: "Garden beds need attention",
    description: "Several garden beds near the library are overgrown.",
    location: "Library courtyard",
    category: "Green Space Maintenance",
    status: "Pending",
    reportedAt: "2026-03-15T08:20:00.000Z",
  },
  {
    id: "EC-1044",
    title: "Broken sprinkler running overnight",
    description: "A sprinkler appears to be running continuously overnight.",
    location: "East lawn",
    category: "Water Wastage",
    status: "In Progress",
    reportedAt: "2026-03-14T16:45:00.000Z",
  },
  {
    id: "EC-1043",
    title: "Overflowing bins by the cafeteria",
    description: "Waste bins are full and need an additional collection.",
    location: "Cafeteria entrance",
    category: "Waste Management",
    status: "Resolved",
    reportedAt: "2026-03-13T12:15:00.000Z",
    resolvedAt: "2026-03-15T09:00:00.000Z",
  },
  {
    id: "EC-1042",
    title: "Fans running in vacant classroom",
    description: "Ceiling fans were left running in an unused classroom.",
    location: "Arts Building, room 204",
    category: "Electricity Wastage",
    status: "Pending",
    reportedAt: "2026-03-12T10:05:00.000Z",
  },
  {
    id: "EC-1041",
    title: "Saplings need watering",
    description: "Newly planted saplings are drying out near the west gate.",
    location: "West gate garden",
    category: "Green Space Maintenance",
    status: "Resolved",
    reportedAt: "2026-03-11T07:40:00.000Z",
    resolvedAt: "2026-03-13T16:00:00.000Z",
  },
];

export const mockSuggestions = [
  {
    id: "water-1",
    category: "Water Conservation",
    title: "Turn off taps after use",
    description:
      "Check that taps are fully closed after use and report drips promptly to prevent unnecessary water loss.",
    icon: "droplets",
  },
  {
    id: "water-2",
    category: "Water Conservation",
    title: "Water gardens thoughtfully",
    description:
      "Water campus plants early in the morning or later in the day so less moisture evaporates.",
    icon: "leaf",
  },
  {
    id: "electricity-1",
    category: "Electricity Conservation",
    title: "Switch off when leaving",
    description:
      "Switch off lights, fans, and projectors when the classroom is empty.",
    icon: "lightbulb",
  },
  {
    id: "electricity-2",
    category: "Electricity Conservation",
    title: "Make the most of daylight",
    description:
      "Open blinds and use natural light where possible instead of switching on every light.",
    icon: "sun",
  },
  {
    id: "waste-1",
    category: "Waste Management",
    title: "Sort waste at the bin",
    description:
      "Separate recyclable and non-recyclable waste using the campus bin labels.",
    icon: "recycle",
  },
  {
    id: "waste-2",
    category: "Waste Management",
    title: "Choose reusables",
    description:
      "Bring a refillable bottle and reusable containers to reduce single-use packaging.",
    icon: "recycle",
  },
  {
    id: "green-1",
    category: "Green Space Maintenance",
    title: "Care for campus gardens",
    description:
      "Keep garden paths clear, avoid trampling planting beds, and report damaged plants.",
    icon: "trees",
  },
  {
    id: "green-2",
    category: "Green Space Maintenance",
    title: "Plant for a thriving campus",
    description:
      "Join campus planting days and help care for native trees and pollinator-friendly plants.",
    icon: "trees",
  },
];
