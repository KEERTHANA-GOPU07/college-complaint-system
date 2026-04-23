import { useState } from "react";
export default function SubmitComplaint() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    dept: "",
    category: "",
    complaint: "",
  });
  const [complaintId, setComplaintId] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // const generateComplaintID = () => {
  //   return "CMP" + Math.floor(1000 + Math.random() * 9000); 
  // };
 const generateComplaintID = () => {
  return "CMP-" + Date.now();
};
  const handleSubmit = async (e) => {
  e.preventDefault();

  const id = generateComplaintID();

  const newComplaint = {
    ...form,
    complaintId: id,
    status: "Pending",
  };

  try {
    const res = await fetch("http://localhost:5000/api/complaints/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newComplaint),
    });

    const data = await res.json();

    alert(`Complaint Submitted Successfully! ID: ${data.complaintId}`);
    setComplaintId(data.complaintId);

    setForm({
      name: "",
      email: "",
      dept: "",
      category: "",
      complaint: "",
    });

  } catch (error) {
    console.error(error);
    alert("Error submitting complaint ❌");
  }
};
  const handleCopy = () => {
    navigator.clipboard.writeText(complaintId);
    alert("Complaint ID copied ✅");
  };
 

  return (
    <div className="form-container">
      <h2>Submit Complaint</h2>

      <form onSubmit={handleSubmit} className="form-box">

        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} required />

        <label>Email</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Department</label>
        <select name="dept" value={form.dept} onChange={handleChange} required>
          <option value="">Select</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
          <option value="MECH">MECH</option>
          <option value="CIVIL">CIVIL</option>
        </select>

        <label>Complaint Category</label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="Faculty">Faculty</option>
          <option value="Hostel">Hostel</option>
          <option value="Lab">Lab</option>
          <option value="Ragging">Ragging</option>
          <option value="Exams">Exams</option>
        </select>

        <label>Complaint</label>
        <textarea
          name="complaint"
          value={form.complaint}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit</button>
      </form>
      {/* ✅ Show ID + Copy Button */}
{complaintId && (
  <div style={{ marginTop: "10px" }}>
    <h3 style={{ color: "green" }}>
      Your Complaint ID: {complaintId}
    </h3>

    <button onClick={handleCopy} style={{ marginTop: "5px" }}>
      Copy ID
    </button>
  </div>
)}
    </div>
  );
}
