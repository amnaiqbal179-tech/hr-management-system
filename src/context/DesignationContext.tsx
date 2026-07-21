"use client";
import React, { createContext, useContext, useState } from "react";

interface Designation {
  sNo: number;
  branch: string;
  department: string;
  designationName: string;
}

interface DesignationContextType {
  designations: Designation[];
  addDesignation: (designation: Omit<Designation, "sNo">) => void;
}

const DesignationContext = createContext<DesignationContextType | undefined>(undefined);

export function DesignationProvider({ children }: { children: React.ReactNode }) {
  const [designations, setDesignations] = useState<Designation[]>([
    { sNo: 1, branch: "Canada", department: "Technology", designationName: "Systems manager" },
    { sNo: 2, branch: "Dubai", department: "Technology", designationName: "Developer" },
    { sNo: 3, branch: "KSA", department: "HR", designationName: "HR Manager" },
  ]);

  const addDesignation = (newDesig: Omit<Designation, "sNo">) => {
    setDesignations((prev) => [
      { sNo: prev.length + 1, ...newDesig },
      ...prev,
    ]);
  };

  return (
    <DesignationContext.Provider value={{ designations, addDesignation }}>
      {children}
    </DesignationContext.Provider>
  );
}

export function useDesignation() {
  const context = useContext(DesignationContext);
  if (!context) {
    throw new Error("useDesignation must be used within a DesignationProvider");
  }
  return context;
}