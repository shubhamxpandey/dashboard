// Each entry describes an incident as reported by the store team.
export const sampleIssues = [
  [
    "Cold room temperature rising",
    "Equipment",
    "High",
    "In Progress",
    "Engineer booked to inspect the condenser. Log readings hourly.",
  ],
  [
    "Card reader offline at till two",
    "Technology",
    "High",
    "New",
    "Customers are being redirected to the service counter.",
  ],
  [
    "Delivery missing two cartons",
    "Inventory",
    "Medium",
    "In Progress",
    "Compare the signed delivery slip with the supplier invoice.",
  ],
  [
    "Water pooling near entrance",
    "Facilities",
    "High",
    "In Progress",
    "A floor sign is in place. Check the door seal before reopening the entrance.",
  ],
  [
    "Shelf labels out of date",
    "Merchandising",
    "Low",
    "New",
    "The promotional aisle still shows last week’s pricing.",
  ],
  [
    "Weekend shift uncovered",
    "Staffing",
    "Medium",
    "New",
    "The Sunday closing shift needs a second supervisor.",
  ],
  [
    "Receipt printer jams",
    "Technology",
    "Low",
    "Resolved",
    "Replacement rollers installed and tested at checkout.",
  ],
  [
    "Freezer door seal damaged",
    "Equipment",
    "High",
    "New",
    "Stock has been moved to the backup freezer.",
  ],
  [
    "Stock count mismatch",
    "Inventory",
    "Medium",
    "In Progress",
    "Recount the beverages section before the next order.",
  ],
  [
    "Display lighting flickers",
    "Facilities",
    "Low",
    "Resolved",
    "The maintenance team replaced the faulty driver.",
  ],
  [
    "Returns queue building up",
    "Staffing",
    "Medium",
    "New",
    "Review coverage during the afternoon handover.",
  ],
  [
    "Emergency exit sign replaced",
    "Facilities",
    "High",
    "Resolved",
    "Store manager confirmed the new sign works.",
  ],
];

export function createSampleIssues() {
  const stores = ["101", "204", "312", "405"];
  const managers = ["Maya Shah", "Leo Martin", "Aditi Rao", "Sam Chen"];
  return sampleIssues.map(([title, category, priority, status, details], index) => ({
    id: index + 1, title, category, priority, status, details,
    store: stores[index % stores.length],
    manager: managers[index % managers.length],
    reported: "2026-12-" + (29 - index),
    followUp: [0, 2, 3].includes(index),
    notes: [],
  }));
}
