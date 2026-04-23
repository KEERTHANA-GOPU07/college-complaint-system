import { useState } from "react";

export default function TrackComplaint() {
  const [id, setId] = useState("");
  const [result, setResult] = useState(null);

  const handleSearch = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/complaints");
    const data = await res.json();

    const found = data.find((c) => c.complaintId === id);

    if (found) {
      setResult(found);
    } else {
      setResult("NOT_FOUND");
    }
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="form-container">
      <h2>Track Complaint</h2>

      <div className="form-box">
        <label>Enter Complaint ID</label>
        <input value={id} onChange={(e) => setId(e.target.value)} />

        <button onClick={handleSearch}>Track</button>
      </div>

      {result === "NOT_FOUND" && <p>No complaint found with that ID.</p>}

      {result && result !== "NOT_FOUND" && (
        <div className="complaint-card">
          <h3>Complaint Details</h3>
          <p><strong>ID:</strong> {result.complaintId}</p>
          <p><strong>Name:</strong> {result.name}</p>
          <p><strong>Email:</strong> {result.email}</p>
          <p><strong>Department:</strong> {result.dept}</p>
          <p><strong>Category:</strong> {result.category}</p>
          <p><strong>Complaint:</strong> {result.complaint}</p>
          <p>
            <strong>Status:</strong>{" "}
            {result.status}
          </p>
        </div>
      )}
    </div>
  );
}