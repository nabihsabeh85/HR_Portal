import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { storage } from "../data/storage";

const AuthContext = createContext(null);

const CURRENT_USER_KEY = "hr_portal_current_user";

const createId = (prefix) => `${prefix}-${crypto.randomUUID().slice(0, 8)}`;

export function AuthProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const seeded = storage.init();
    setUsers(seeded.users);
    setEmployees(seeded.employees);
    setLeaves(seeded.leaves);

    const rawCurrent = localStorage.getItem(CURRENT_USER_KEY);
    if (rawCurrent) {
      setCurrentUser(JSON.parse(rawCurrent));
    }
  }, []);

  useEffect(() => {
    if (users.length) storage.saveUsers(users);
  }, [users]);

  useEffect(() => {
    if (employees.length) storage.saveEmployees(employees);
  }, [employees]);

  useEffect(() => {
    if (leaves.length) storage.saveLeaves(leaves);
  }, [leaves]);

  const signup = ({ name, email, password, role }) => {
    if (users.some((user) => user.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: "Email already registered." };
    }
    const newUser = { id: createId("u"), name, email, password, role };
    setUsers((prev) => [...prev, newUser]);
    return { success: true };
  };

  const login = ({ email, password }) => {
    const found = users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password
    );
    if (!found) {
      return { success: false, message: "Invalid email or password." };
    }
    setCurrentUser(found);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(found));
    return { success: true, user: found };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(CURRENT_USER_KEY);
  };

  const addEmployee = (employeeData) => {
    const employee = { id: createId("emp"), ...employeeData };
    setEmployees((prev) => [...prev, employee]);
    return employee;
  };

  const updateEmployee = (id, payload) => {
    setEmployees((prev) => prev.map((item) => (item.id === id ? { ...item, ...payload } : item)));
  };

  const upsertCurrentUserEmployeeProfile = (payload) => {
    if (!currentUser) return;
    const existing = employees.find((item) => item.userId === currentUser.id);
    if (existing) {
      updateEmployee(existing.id, payload);
      return;
    }
    addEmployee({ ...payload, userId: currentUser.id, email: currentUser.email });
  };

  const submitLeaveRequest = ({ startDate, endDate, reason }) => {
    const employee = employees.find((item) => item.userId === currentUser?.id);
    const request = {
      id: createId("leave"),
      employeeId: employee?.id ?? "unlinked",
      employeeName: employee?.fullName ?? currentUser?.name ?? "Unknown",
      startDate,
      endDate,
      reason,
      status: "pending",
    };
    setLeaves((prev) => [...prev, request]);
  };

  const updateLeaveStatus = (id, status) => {
    setLeaves((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
  };

  const value = useMemo(
    () => ({
      users,
      employees,
      leaves,
      currentUser,
      signup,
      login,
      logout,
      addEmployee,
      updateEmployee,
      upsertCurrentUserEmployeeProfile,
      submitLeaveRequest,
      updateLeaveStatus,
    }),
    [users, employees, leaves, currentUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
