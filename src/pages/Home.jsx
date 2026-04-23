import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-container">

      {/* Banner */}
      <div className="banner">
        <h1>College Complaint Management System</h1>
        <p>Your voice matters! Register your concern and track updates instantly.</p>

        <div className="banner-buttons">
          <Link to="/submit" className="btn primary">Submit Complaint</Link>
          <Link to="/track" className="btn secondary">Track Complaint</Link>
        </div>
      </div>

      {/* Categories Section */}
      <h2 className="section-title">Complaint Categories</h2>

      <div className="categories">

        <div className="category-card">
          <span className="icon">👨‍🏫</span>
          <h3>Faculty Issues</h3>
          <p>Teaching concerns, behavior issues, or academic conflicts.</p>
        </div>

        <div className="category-card">
          <span className="icon">🏠</span>
          <h3>Hostel Issues</h3>
          <p>Room problems, food concerns, or maintenance requests.</p>
        </div>

        <div className="category-card">
          <span className="icon">🔬</span>
          <h3>Lab Issues</h3>
          <p>Equipment issues, lack of resources, or safety concerns.</p>
        </div>

        <div className="category-card">
          <span className="icon">⚠️</span>
          <h3>Ragging Complaints</h3>
          <p>Report harassment or ragging incidents confidentially.</p>
        </div>

        <div className="category-card">
          <span className="icon">📝</span>
          <h3>Exam Issues</h3>
          <p>Exam errors, mismanagement, revaluation concerns.</p>
        </div>

      </div>

    </div>
  );
}