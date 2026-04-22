import seedUsers from "./seedUsers.json";
import seedEmployees from "./seedEmployees.json";
import seedLeaves from "./seedLeaves.json";

const STORAGE_KEYS = {
  users: "hr_portal_users",
  employees: "hr_portal_employees",
  leaves: "hr_portal_leaves",
};

const clone = (value) => JSON.parse(JSON.stringify(value));

const readOrSeed = (key, seedData) => {
  const raw = localStorage.getItem(key);
  if (!raw) {
    localStorage.setItem(key, JSON.stringify(seedData));
    return clone(seedData);
  }
  try {
    return JSON.parse(raw);
  } catch (error) {
    localStorage.setItem(key, JSON.stringify(seedData));
    return clone(seedData);
  }
};

const write = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const storage = {
  init() {
    return {
      users: readOrSeed(STORAGE_KEYS.users, seedUsers),
      employees: readOrSeed(STORAGE_KEYS.employees, seedEmployees),
      leaves: readOrSeed(STORAGE_KEYS.leaves, seedLeaves),
    };
  },
  saveUsers(users) {
    write(STORAGE_KEYS.users, users);
  },
  saveEmployees(employees) {
    write(STORAGE_KEYS.employees, employees);
  },
  saveLeaves(leaves) {
    write(STORAGE_KEYS.leaves, leaves);
  },
};
