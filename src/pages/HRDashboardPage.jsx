import { useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";

const emptyForm = {
  fullName: "",
  email: "",
  phone: "",
  department: "",
  jobTitle: "",
  joinDate: "",
  address: "",
};

function HRDashboardPage() {
  const { employees, leaves, addEmployee, updateLeaveStatus } = useAuth();
  const [newEmployee, setNewEmployee] = useState(emptyForm);

  const leaveStats = useMemo(
    () => ({
      pending: leaves.filter((item) => item.status === "pending").length,
      approved: leaves.filter((item) => item.status === "approved").length,
      rejected: leaves.filter((item) => item.status === "rejected").length,
    }),
    [leaves]
  );

  const handleInput = (event) => {
    const { name, value } = event.target;
    setNewEmployee((prev) => ({ ...prev, [name]: value }));
  };

  const onAddEmployee = (event) => {
    event.preventDefault();
    addEmployee(newEmployee);
    setNewEmployee(emptyForm);
  };

  return (
    <section className="grid lg-2">
      <article className="card">
        <h2>HR Dashboard</h2>
        <div className="stats">
          <p>Total Employees: {employees.length}</p>
          <p>Pending Leaves: {leaveStats.pending}</p>
          <p>Approved Leaves: {leaveStats.approved}</p>
          <p>Rejected Leaves: {leaveStats.rejected}</p>
        </div>
      </article>

      <article className="card">
        <h2>New Employee Details</h2>
        <form onSubmit={onAddEmployee} className="form-grid">
          <label>
            Full Name
            <input name="fullName" value={newEmployee.fullName} onChange={handleInput} required />
          </label>
          <label>
            Email
            <input name="email" type="email" value={newEmployee.email} onChange={handleInput} required />
          </label>
          <label>
            Phone
            <input name="phone" value={newEmployee.phone} onChange={handleInput} required />
          </label>
          <label>
            Department
            <input name="department" value={newEmployee.department} onChange={handleInput} required />
          </label>
          <label>
            Job Title
            <input name="jobTitle" value={newEmployee.jobTitle} onChange={handleInput} required />
          </label>
          <label>
            Join Date
            <input name="joinDate" type="date" value={newEmployee.joinDate} onChange={handleInput} required />
          </label>
          <label className="col-span">
            Address
            <textarea name="address" value={newEmployee.address} onChange={handleInput} rows="2" required />
          </label>
          <button className="btn" type="submit">
            Save Employee
          </button>
        </form>
      </article>

      <article className="card col-span-all">
        <h2>Employee Profiles</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Job Title</th>
                <th>Email</th>
                <th>Join Date</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.fullName}</td>
                  <td>{employee.department}</td>
                  <td>{employee.jobTitle}</td>
                  <td>{employee.email}</td>
                  <td>{employee.joinDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      <article className="card col-span-all">
        <h2>Leave Request Management</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>From</th>
                <th>To</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {leaves.map((item) => (
                <tr key={item.id}>
                  <td>{item.employeeName}</td>
                  <td>{item.startDate}</td>
                  <td>{item.endDate}</td>
                  <td>{item.reason}</td>
                  <td>
                    <span className={`badge badge-${item.status}`}>{item.status}</span>
                  </td>
                  <td className="actions">
                    <button className="btn-small" onClick={() => updateLeaveStatus(item.id, "approved")}>
                      Approve
                    </button>
                    <button className="btn-small btn-danger" onClick={() => updateLeaveStatus(item.id, "rejected")}>
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  );
}

export default HRDashboardPage;
