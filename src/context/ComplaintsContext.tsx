import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type ComplaintStatus = "Pending" | "In Progress" | "Resolved" | "Rejected";
export type ComplaintPriority = "High" | "Medium" | "Low";

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  photoUrls: string[];
  priority: ComplaintPriority;
  status: ComplaintStatus;
  citizenName: string;
  department: string;
  submittedDate: string;
  updatedAt: string;
}

export interface CreateComplaintInput {
  title: string;
  description: string;
  category: string;
  location: string;
  photoUrls?: string[];
  priority: ComplaintPriority;
  citizenName?: string;
}

interface ComplaintsContextValue {
  complaints: Complaint[];
  addComplaint: (input: CreateComplaintInput) => Complaint;
  updateComplaintStatus: (id: string, status: ComplaintStatus) => void;
}

const STORAGE_KEY = "citysorter-complaints";

const seedComplaints: Complaint[] = [
  {
    id: "CS2024001",
    title: "Pothole on MG Road",
    description: "Large pothole near the signal causing traffic disruption and safety risk.",
    category: "Road Maintenance",
    location: "MG Road, Sector 15",
    photoUrls: [],
    priority: "High",
    status: "In Progress",
    citizenName: "Rajesh Kumar",
    department: "PWD",
    submittedDate: "2024-01-15",
    updatedAt: new Date("2024-01-16T09:30:00").toISOString(),
  },
  {
    id: "CS2024002",
    title: "Streetlight not working",
    description: "Streetlight has been off for 5 days making the area unsafe at night.",
    category: "Electrical",
    location: "Park Street",
    photoUrls: [],
    priority: "Medium",
    status: "Resolved",
    citizenName: "Priya Sharma",
    department: "Electricity",
    submittedDate: "2024-01-10",
    updatedAt: new Date("2024-01-12T14:00:00").toISOString(),
  },
  {
    id: "CS2024003",
    title: "Garbage not collected",
    description: "Waste has not been collected for 3 days in the residential lane.",
    category: "Sanitation",
    location: "Residency Road",
    photoUrls: [],
    priority: "Low",
    status: "Pending",
    citizenName: "Mohammad Ali",
    department: "Sanitation",
    submittedDate: "2024-01-12",
    updatedAt: new Date("2024-01-12T10:45:00").toISOString(),
  },
];

const ComplaintsContext = createContext<ComplaintsContextValue | undefined>(undefined);

const getDepartmentByCategory = (category: string): string => {
  const normalized = category.toLowerCase();
  if (normalized.includes("road") || normalized.includes("pothole")) return "PWD";
  if (normalized.includes("light") || normalized.includes("electric")) return "Electricity";
  if (normalized.includes("water")) return "Water Supply";
  if (normalized.includes("garbage") || normalized.includes("sanitation")) return "Sanitation";
  return "General Services";
};

const getInitialComplaints = (): Complaint[] => {
  if (typeof window === "undefined") return seedComplaints;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedComplaints;

    const parsed = JSON.parse(raw) as Complaint[];
    if (!Array.isArray(parsed)) return seedComplaints;
    return parsed;
  } catch {
    return seedComplaints;
  }
};

const createComplaintId = (currentCount: number): string => {
  const year = new Date().getFullYear();
  const serial = String(currentCount + 1).padStart(4, "0");
  return `CS${year}${serial}`;
};

export const ComplaintsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [complaints, setComplaints] = useState<Complaint[]>(getInitialComplaints);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
  }, [complaints]);

  const addComplaint = useCallback((input: CreateComplaintInput): Complaint => {
    const now = new Date();
    const submittedDate = now.toISOString().slice(0, 10);

    const complaint: Complaint = {
      id: createComplaintId(complaints.length),
      title: input.title,
      description: input.description,
      category: input.category,
      location: input.location,
      photoUrls: input.photoUrls ?? [],
      priority: input.priority,
      status: "Pending",
      citizenName: input.citizenName || "Current Citizen",
      department: getDepartmentByCategory(input.category),
      submittedDate,
      updatedAt: now.toISOString(),
    };

    setComplaints((prev) => [complaint, ...prev]);
    return complaint;
  }, [complaints.length]);

  const updateComplaintStatus = useCallback((id: string, status: ComplaintStatus) => {
    setComplaints((prev) =>
      prev.map((complaint) =>
        complaint.id === id
          ? {
              ...complaint,
              status,
              updatedAt: new Date().toISOString(),
            }
          : complaint,
      ),
    );
  }, []);

  const value = useMemo(
    () => ({
      complaints,
      addComplaint,
      updateComplaintStatus,
    }),
    [addComplaint, complaints, updateComplaintStatus],
  );

  return <ComplaintsContext.Provider value={value}>{children}</ComplaintsContext.Provider>;
};

export const useComplaints = (): ComplaintsContextValue => {
  const context = useContext(ComplaintsContext);
  if (!context) {
    throw new Error("useComplaints must be used within ComplaintsProvider");
  }
  return context;
};
