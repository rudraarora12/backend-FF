import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="brand-logo">
            <div className="brand-icon">II</div>
            <span>Interview Intelligence</span>
          </div>
          <p>Company guides, candidate reports, and practice tools for your next interview.</p>
        </div>

        <div className="footer-col">
          <h4>Platform</h4>
          <ul>
            <li><Link to="/companies">Explore Companies</Link></li>
            <li><Link to="/experiences">Candidate Experiences</Link></li>
            <li><Link to="/questions">Question Bank</Link></li>
            <li><Link to="/preparation">Study Planner</Link></li>
            <li><Link to="/dashboard">Preparation Dashboard</Link></li>
            <li><Link to="/interview-connect">Interview Connect</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Candidate Tools</h4>
          <ul>
            <li><Link to="/submit">Share Experience</Link></li>
            <li><Link to="/dashboard">Personal Dashboard</Link></li>
            <li><Link to="/profile">Student Profile</Link></li>
            <li><Link to="/admin">Admin Moderation</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Account</h4>
          <ul>
            <li><Link to="/login">Sign In</Link></li>
            <li><Link to="/register">Create Account</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Interview Intelligence. Built for Students & Job Seekers.</span>
      </div>
    </footer>
  );
}
