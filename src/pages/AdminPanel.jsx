import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminPanel() {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);

    useEffect(() => {
  if (localStorage.getItem("adminLoggedIn") !== "true") {
    navigate("/admin-login");
  }

  fetch("http://localhost:5000/api/complaints")
    .then((res) => res.json())
    .then((data) => setComplaints(data))
    .catch((err) => console.error(err));
}, []);

  // Mark complaint as resolved
  const markResolved = async (id) => {
  try {
    await fetch(`http://localhost:5000/api/complaints/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: "Resolved" }),
    });

    // Refresh data
    const res = await fetch("http://localhost:5000/api/complaints");
    const data = await res.json();
    setComplaints(data);

  } catch (err) {
    console.error(err);
  }
};

  // Delete complaint
  const deleteComplaint = async (id) => {
  try {
    await fetch(`http://localhost:5000/api/complaints/${id}`, {
      method: "DELETE",
    });

    // Refresh
    const res = await fetch("http://localhost:5000/api/complaints");
    const data = await res.json();
    setComplaints(data);

  } catch (err) {
    console.error(err);
  }
};

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    navigate("/admin-login");
  };

  return (
    <div className="view-container">
      <h2>Admin Dashboard</h2>

      <button onClick={handleLogout} style={{ marginBottom: "20px" }}>
        Logout
      </button>

      {complaints.length === 0 ? (
        <p>No Complaints Available</p>
      ) : (
        complaints.map((c, i) => (
          <div key={i} className="complaint-card">
            <h3>{c.name}</h3>
            <p><strong>Email:</strong> {c.email}</p>
            <p><strong>Department:</strong> {c.dept}</p>
            <p><strong>Complaint:</strong> {c.complaint}</p>
            <p><strong>Status:</strong> {c.status}</p>

           
            {c.status !== "Resolved" && (
  <button
    onClick={() => markResolved(c._id)}
    style={{ marginRight: "10px" }}
  >
    Mark as Resolved
  </button>
)}
            <button
              onClick={() => deleteComplaint(c._id)}
              style={{ background: "red", color: "white" }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}