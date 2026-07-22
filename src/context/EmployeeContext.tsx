"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  phone: string;
  joining: string;
}

interface EmployeeContextType {
  employees: Employee[];
  addEmployee: (employee: any) => Promise<boolean>;
  fetchEmployees: () => Promise<void>;
}

const EmployeeContext = createContext<EmployeeContextType | undefined>(undefined);

export function EmployeeProvider({ children }: { children: React.ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>([]);

  // Fetch employees from backend with JWT token
  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem("token"); // Assuming token is stored in localStorage after login
      const res = await fetch("/api/employees", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        // Map database fields to frontend interface if needed
        const formatted = data.data.map((emp: any) => ({
          id: emp.id.toString(),
          name: `${emp.firstName} ${emp.lastName}`,
          email: emp.email,
          department: emp.company?.name || "N/A", // or department if available
          designation: emp.designation?.name || "N/A",
          phone: emp.phone,
          joining: new Date(emp.joiningDate).toLocaleDateString(),
        }));
        setEmployees(formatted);
      }
    } catch (error) {
      console.error("Failed to fetch employees", error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const addEmployee = async (empData: any) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/employees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(empData),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        await fetchEmployees(); // Refresh list from backend database
        return true;
      }
      return false;
    } catch (error) {
      console.error("Failed to add employee", error);
      return false;
    }
  };

  return (
    <EmployeeContext.Provider value={{ employees, addEmployee, fetchEmployees }}>
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployee() {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error("useEmployee must be used within an EmployeeProvider");
  }
  return context;
}