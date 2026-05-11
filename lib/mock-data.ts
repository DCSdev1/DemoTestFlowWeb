export type ClaimStatus = "New" | "In Review" | "Pending Approval" | "Approved" | "Escalated" | "Closed";
export type ClaimPriority = "Low" | "Medium" | "High" | "Critical";

export type Claim = {
  id: string;
  customer: string;
  policy: string;
  status: ClaimStatus;
  priority: ClaimPriority;
  amount: number;
  agent: string;
  updated: string;
  type: string;
  sla: string;
  risk: number;
  region: string;
};

export const agents = ["Marta Rossi", "Evan Grant", "Lena Okafor", "Noah Patel", "Iris Becker", "Sofia Marin"];

export const claims: Claim[] = Array.from({ length: 64 }, (_, index) => {
  const statuses: ClaimStatus[] = ["New", "In Review", "Pending Approval", "Approved", "Escalated", "Closed"];
  const priorities: ClaimPriority[] = ["Low", "Medium", "High", "Critical"];
  const customers = [
    "Helios Logistics AG",
    "Northwind Textiles",
    "Aster Energy Iberia",
    "Fabrikam Medical",
    "Contoso Bank Europe",
    "BluePeak Retail Group",
    "Alpine Fleet Services",
    "Vertex Manufacturing"
  ];
  const types = ["Property loss", "Fleet collision", "Business interruption", "Cyber liability", "Workers compensation"];
  const regions = ["EMEA", "North America", "LATAM", "APAC"];
  return {
    id: `CLM-${2026}-${String(7300 + index).padStart(5, "0")}`,
    customer: customers[index % customers.length],
    policy: `POL-${String(840000 + index * 17)}`,
    status: statuses[index % statuses.length],
    priority: priorities[(index + 1) % priorities.length],
    amount: 12000 + ((index * 9417) % 430000),
    agent: agents[index % agents.length],
    updated: `${(index % 9) + 1}h ago`,
    type: types[index % types.length],
    sla: index % 7 === 0 ? "Breached" : index % 5 === 0 ? "At risk" : "On track",
    risk: 38 + ((index * 11) % 61),
    region: regions[index % regions.length]
  };
});

export const policies = [
  { id: "POL-840000", holder: "Helios Logistics AG", status: "Active", renewal: "2026-06-14", risk: "Medium", premium: "$418,000" },
  { id: "POL-840017", holder: "Northwind Textiles", status: "Active", renewal: "2026-05-29", risk: "High", premium: "$236,400" },
  { id: "POL-840034", holder: "Aster Energy Iberia", status: "Under review", renewal: "2026-07-03", risk: "Critical", premium: "$1,240,000" },
  { id: "POL-840051", holder: "Fabrikam Medical", status: "Active", renewal: "2026-08-18", risk: "Low", premium: "$184,900" }
];

export const auditEvents = [
  ["17:42", "System", "Document OCR completed for CLM-2026-07312", "Success"],
  ["17:38", "Marta Rossi", "Requested second-level approval", "Pending"],
  ["17:25", "API Gateway", "Policy validation retry succeeded", "Recovered"],
  ["17:04", "Evan Grant", "Bulk assigned 12 claims to regional queue", "Changed"],
  ["16:58", "Risk Engine", "Raised fraud indicator on CLM-2026-07307", "Alert"]
];
