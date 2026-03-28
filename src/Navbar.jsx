export default function Navbar({ onNavClick, currentSection, profileImage }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-title">PublishHub</div>
        <div className="navbar-links">
          <button 
            className={`nav-btn ${currentSection === "home" ? "active" : ""}`}
            onClick={() => onNavClick("home")}
          >
            Home
          </button>
          <button 
            className={`nav-btn ${currentSection === "draft" ? "active" : ""}`}
            onClick={() => onNavClick("draft")}
          >
            Draft
          </button>
          <button 
            className={`nav-btn ${currentSection === "articles" ? "active" : ""}`}
            onClick={() => onNavClick("articles")}
          >
            My Articles
          </button>
          <img
            src={profileImage}
            alt="Profile"
            className="profile-image-btn"
            onClick={() => onNavClick("profile")}
            title="Profile"
          />
        </div>
      </div>
    </nav>
  );
}
