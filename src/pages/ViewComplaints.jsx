import { useEffect, useState } from "react";

export default function ViewComplaints() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
  fetch("http://localhost:5000/api/complaints")
    .then((res) => res.json())
    .then((data) => setComplaints(data))
    .catch((err) => console.error(err));
}, []);

  return (
    <div className="view-container">
      <h2>All Complaints</h2>

      {complaints.length === 0 ? (
        <p>No complaints submitted yet.</p>
      ) : (
        complaints.map((c, i) => (
          <div key={i} className="complaint-card">
            <h3>{c.name}</h3>
            <p><strong>ID:</strong> {c.complaintId}</p>
            <p><strong>Email:</strong> {c.email}</p>
            <p><strong>Department:</strong> {c.dept}</p>
            <p><strong>Complaint category:</strong> {c.category}</p>
            <p><strong>Complaint:</strong> {c.complaint}</p>
          </div>
        ))
      )}
    </div>
  );
}