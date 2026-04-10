"use client";

export type Complaint = {
  id: string;
  category: string;
  description: string;
  status: "Open" | "Resolved";
  location: string;
  timeOpen: string;
  initialDaysOpen: number;
  supporters: number;
  fileName?: string;
  isProtestActive?: boolean;
  isRtiRaised?: boolean;
};

// Initial realistic seed data
const SEED_COMPLAINTS: Complaint[] = [
  { id: "SP-20240501-A1B2", category: "Garbage", description: "Garbage hasn't been picked up for 3 days near the market.", status: "Open", location: "Andheri West, Mumbai", timeOpen: "5.2h", initialDaysOpen: 0, supporters: 12, fileName: "garbage_photo.jpg" },
  { id: "SP-20240501-L9K2", category: "Water Leakage", description: "Main water pipe leakage causing major water waste.", status: "Open", location: "Colaba, Mumbai", timeOpen: "12h", initialDaysOpen: 2, supporters: 45 },
  { id: "SP-20240501-X9Y8", category: "Water", description: "Minor leak in local park tap.", status: "Resolved", location: "Bandra East, Mumbai", timeOpen: "3.0h", initialDaysOpen: 1, supporters: 5 },
  { id: "SP-20240501-M3N4", category: "Road", description: "Massive pothole causing traffic jams daily.", status: "Resolved", location: "Kurla, Mumbai", timeOpen: "12h", initialDaysOpen: 4, supporters: 8, fileName: "pothole_evidence.pdf" },
  { id: "SP-20240501-R7T1", category: "Pothole", description: "Deep potholes on the service road. Extremely dangerous at night.", status: "Open", location: "Goregaon East, Mumbai", timeOpen: "96h", initialDaysOpen: 4, supporters: 21 }
];

export const getComplaints = (): Complaint[] => {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem("sevapulse_complaints");
  if (!stored) {
    localStorage.setItem("sevapulse_complaints", JSON.stringify(SEED_COMPLAINTS));
    return SEED_COMPLAINTS;
  }
  return JSON.parse(stored);
};

export const addComplaint = (complaint: Complaint) => {
  if (typeof window === "undefined") return;
  const current = getComplaints();
  localStorage.setItem("sevapulse_complaints", JSON.stringify([complaint, ...current]));
};

export const resolveComplaint = (id: string) => {
  if (typeof window === "undefined") return;
  const current = getComplaints();
  const updated = current.map(c => c.id === id ? { ...c, status: "Resolved" as const } : c);
  localStorage.setItem("sevapulse_complaints", JSON.stringify(updated));
};

export const supportComplaint = (id: string): number => {
  if (typeof window === "undefined") return 0;
  const current = getComplaints();
  let newCount = 0;
  const updated = current.map(c => {
    if (c.id === id) {
      newCount = (c.supporters || 0) + 1;
      return { ...c, supporters: newCount };
    }
    return c;
  });
  localStorage.setItem("sevapulse_complaints", JSON.stringify(updated));
  return newCount;
};

export const triggerProtest = (id: string) => {
  if (typeof window === "undefined") return;
  const current = getComplaints();
  const updated = current.map(c => c.id === id ? { ...c, isProtestActive: true } : c);
  localStorage.setItem("sevapulse_complaints", JSON.stringify(updated));
};

export const raiseRti = (id: string) => {
  if (typeof window === "undefined") return;
  const current = getComplaints();
  const updated = current.map(c => c.id === id ? { ...c, isRtiRaised: true } : c);
  localStorage.setItem("sevapulse_complaints", JSON.stringify(updated));
};

export const getResolvedCount = (): number => {
  return getComplaints().filter((c) => c.status === "Resolved").length;
};
