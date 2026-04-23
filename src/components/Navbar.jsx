import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">College CMS</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/submit">Submit Complaint</Link>
        <Link to="/view">View Complaints</Link>
        <Link to="/admin-login">Admin</Link>
        <Link to="/track">Track Complaint</Link>
      </div>
    </nav>
  );
}