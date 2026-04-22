import { useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";

const defaultProfile = {
  fullName: "",
  phone: "",
  department: "",
  jobTitle: "",
  joinDate: "",
  address: "",
};

function EmployeeDashboardPage() {
  const { currentUser, employees, leaves, upsertCurrentUserEmployeeProfile, submitLeaveRequest } = useAuth();
  const existingProfile = useMemo(
    () => employees.find((employee) => employee.userId === currentUser?.id),
    [employees, currentUser]
  );
  const [profile, setProfile] = useState(() => ({
    ...defaultProfile,
    fullName: existingProfile?.fullName ?? currentUser?.name ?? "",
    phone: existingProfile?.phone ?? "",
    department: existingProfile?.department ?? "",
    jobTitle: existingProfile?.jobTitle ?? "",
    joinDate: existingProfile?.joinDate ?? "",
    address: existingProfile?.address ?? "",
  }));
  const [leaveForm, setLeaveForm] = useState({ startDate: "", endDate: "", reason: "" });

  const myLeaves = leaves.filter((leave) => leave.employeeId === existingProfile?.id);

  const onProfileChange = (event) => {
    const { name, value } = event.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const onLeaveChange = (event) => {
    const { name, value } = event.target;
    setLeaveForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSaveProfile = (event) => {
    event.preventDefault();
    upsertCurrentUserEmployeeProfile(profile);
  };

  const onSubmitLeave = (event) => {
    event.preventDefault();
    submitLeaveRequest(leaveForm);
    setLeaveForm({ startDate: "", endDate: "", reason: "" });
  };

  return (
    <section className="grid lg-2">
      <article className="card">
        <h2>Employee Registration / Profile</h2>
        <form onSubmit={onSaveProfile} className="form-grid">
          <label>
            Full Name
            <input name="fullName" value={profile.fullName} onChange={onProfileChange} required />
          </label>
          <label>
            Phone
            <input name="phone" value={profile.phone} onChange={onProfileChange} required />
          </label>
          <label>
            Department
            <input name="department" value={profile.department} onChange={onProfileChange} required />
          </label>
          <label>
            Job Title
            <input name="jobTitle" value={profile.jobTitle} onChange={onProfileChange} required />
          </label>
          <label>
            Join Date
            <input name="joinDate" type="date" value={profile.joinDate} onChange={onProfileChange} required />
          </label>
          <label className="col-span">
            Address
            <textarea name="address" rows="2" value={profile.address} onChange={onProfileChange} required />
          </label>
          <button className="btn" type="submit">
            Save Profile
          </button>
        </form>
      </article>

      <article className="card">
        <h2>Submit Leave Request</h2>
        <form onSubmit={onSubmitLeave} className="form-grid">
          <label>
            Start Date
            <input
              name="startDate"
              type="date"
              value={leaveForm.startDate}
              onChange={onLeaveChange}
              required
            />
          </label>
          <label>
            End Date
            <input name="endDate" type="date" value={leaveForm.endDate} onChange={onLeaveChange} required />
          </label>
          <label className="col-span">
            Reason
            <textarea name="reason" value={leaveForm.reason} onChange={onLeaveChange} rows="3" required />
          </label>
          <button className="btn" type="submit">
            Submit Request
          </button>
        </form>

        <h3>My Leave Requests</h3>
        <ul className="list">
          {myLeaves.map((leave) => (
            <li key={leave.id}>
              <span>
                {leave.startDate} to {leave.endDate} - {leave.reason}
              </span>
              <span className={`badge badge-${leave.status}`}>{leave.status}</span>
            </li>
          ))}
          {!myLeaves.length && <li>No leave requests yet.</li>}
        </ul>
      </article>
    </section>
  );
}

export default EmployeeDashboardPage;
