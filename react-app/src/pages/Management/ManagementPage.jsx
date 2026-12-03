import { Link } from "react-router";
import "../../styles/management.css";
import MotionToggle from "../../components/layout/MotionToggle.jsx";

export default function ManagementPage() {
  return (
    <>
      <section className="management-hero">
        <div className="management-hero-inner">
          <div className="hero-content">
            <p className="management-eyebrow">THINKFICIAL ENGINEERING NETWORK</p>

            <h1>
              The people<br />
              behind our<br />
              <span>vision.</span>
            </h1>

            <p className="hero-description">
              Meet the minds, innovators and professionals driving excellence,
              technology and innovation at Thinkficial Engineering Network.
            </p>

            <div className="hero-actions">
              <a href="#our-team" className="management-btn">
                Meet Our Team <span>↗</span>
              </a>
            </div>
            <MotionToggle page="management" />

            <div className="hero-bottom-note">
              <span className="status-dot"></span>
              INNOVATION · LEADERSHIP · EXCELLENCE
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>

            <div className="ten-emblem">
              <img
                src={`${import.meta.env.BASE_URL}assets/images/TEN_svg.png`}
                alt="Thinkficial Engineering Network logo"
              />
              <small>MANAGEMENT</small>
            </div>

            <span className="orbit-label orbit-label-top"> FUTURE READY </span>

            <span className="orbit-label orbit-label-bottom">
              INSPIRED BY INNOVATION
            </span>
          </div>
        </div>

        <div className="hero-decoration"></div>
      </section>

      {/* TEAM SECTION */}
      <section className="management-team-section" id="our-team">
        <div className="management-container">
          <div className="management-section-heading">
            <div>
              <p className="management-eyebrow">THE PEOPLE OF TEN</p>

              <h2>Meet our <span>leadership.</span></h2>

              <p>
                A dedicated team of professionals committed to building ideas,
                delivering solutions and shaping the future through technology.
              </p>
            </div>

            <div className="team-count">
              <strong>09</strong>
              <span>TEAM MEMBERS</span>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="profile-top">
                <span className="profile-number">01</span>
                <span className="profile-status"></span>
              </div>
              <div className="profile-avatar">
                <span>AU</span>
              </div>
              <div className="profile-details">
                <span className="profile-category">LEADERSHIP</span>
                <h3>Engr. Augustine Umeliwu</h3>
                <p>Manager</p>
              </div>
              <div className="profile-bottom">
                <span>THINKFICIAL ENGINEERING NETWORK</span>
                <span className="profile-arrow">↗</span>
              </div>
            </article>

            <article className="management-card">
              <div className="profile-top">
                <span className="profile-number">02</span>
                <span className="profile-status"></span>
              </div>
              <div className="profile-avatar">
                <span>RA</span>
              </div>
              <div className="profile-details">
                <span className="profile-category">TECHNOLOGY</span>
                <h3>Raphael Alemoh</h3>
                <p>Chief Technology Officer (CTO)</p>
              </div>
              <div className="profile-bottom">
                <span>THINKFICIAL ENGINEERING NETWORK</span>
                <span className="profile-arrow">↗</span>
              </div>
            </article>

            <article className="management-card">
              <div className="profile-top">
                <span className="profile-number">03</span>
                <span className="profile-status"></span>
              </div>
              <div className="profile-avatar">
                <span>LI</span>
              </div>
              <div className="profile-details">
                <span className="profile-category">ADMINISTRATION</span>
                <h3>Miss Lilian Iwuorah</h3>
                <p>Virtual Assistant</p>
              </div>
              <div className="profile-bottom">
                <span>THINKFICIAL ENGINEERING NETWORK</span>
                <span className="profile-arrow">↗</span>
              </div>
            </article>

            <article className="management-card">
              <div className="profile-top">
                <span className="profile-number">04</span>
                <span className="profile-status"></span>
              </div>
              <div className="profile-avatar">
                <span>GO</span>
              </div>
              <div className="profile-details">
                <span className="profile-category">MARKETING</span>
                <h3>Miss Grace Ogbonna</h3>
                <p>Digital Marketer</p>
              </div>
              <div className="profile-bottom">
                <span>THINKFICIAL ENGINEERING NETWORK</span>
                <span className="profile-arrow">↗</span>
              </div>
            </article>

            <article className="management-card">
              <div className="profile-top">
                <span className="profile-number">05</span>
                <span className="profile-status"></span>
              </div>
              <div className="profile-avatar">
                <span>SA</span>
              </div>
              <div className="profile-details">
                <span className="profile-category">ANALYTICS</span>
                <h3>Mr. Samuel Alkantara</h3>
                <p>Digital Analyst</p>
              </div>
              <div className="profile-bottom">
                <span>THINKFICIAL ENGINEERING NETWORK</span>
                <span className="profile-arrow">↗</span>
              </div>
            </article>

            <article className="management-card">
              <div className="profile-top">
                <span className="profile-number">06</span>
                <span className="profile-status"></span>
              </div>
              <div className="profile-avatar">
                <span>FB</span>
              </div>
              <div className="profile-details">
                <span className="profile-category">BRANDING</span>
                <h3>Miss Favour Barau</h3>
                <p>Brand Manager</p>
              </div>
              <div className="profile-bottom">
                <span>THINKFICIAL ENGINEERING NETWORK</span>
                <span className="profile-arrow">↗</span>
              </div>
            </article>

            <article className="management-card">
              <div className="profile-top">
                <span className="profile-number">07</span>
                <span className="profile-status"></span>
              </div>
              <div className="profile-avatar">
                <span>MA</span>
              </div>
              <div className="profile-details">
                <span className="profile-category">FINANCE</span>
                <h3>Mrs. Maryrose Asogwa</h3>
                <p>Finance Officer</p>
              </div>
              <div className="profile-bottom">
                <span>THINKFICIAL ENGINEERING NETWORK</span>
                <span className="profile-arrow">↗</span>
              </div>
            </article>

            <article className="management-card">
              <div className="profile-top">
                <span className="profile-number">08</span>
                <span className="profile-status"></span>
              </div>
              <div className="profile-avatar">
                <span>MC</span>
              </div>
              <div className="profile-details">
                <span className="profile-category">OPERATIONS</span>
                <h3>Michael Charles</h3>
                <p>Operating Manager</p>
              </div>
              <div className="profile-bottom">
                <span>THINKFICIAL ENGINEERING NETWORK</span>
                <span className="profile-arrow">↗</span>
              </div>
            </article>

            <article className="management-card">
              <div className="profile-top">
                <span className="profile-number">09</span>
                <span className="profile-status"></span>
              </div>
              <div className="profile-avatar">
                <span>BF</span>
              </div>
              <div className="profile-details">
                <span className="profile-category">OPERATIONS</span>
                <h3>Boniface Favour</h3>
                <p>Operating Manager</p>
              </div>
              <div className="profile-bottom">
                <span>THINKFICIAL ENGINEERING NETWORK</span>
                <span className="profile-arrow">↗</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      { /* CALL TO ACTION */ }
      <section className="management-cta">
        <div className="management-container cta-content">

          <div>
            <p className="management-eyebrow">LET'S BUILD SOMETHING GREAT</p>
            <h2>Great ideas begin with <span>great people.</span></h2>
            <p>
              Have a project, training enquiry or business opportunity? Our team
              is ready to hear from you.
            </p>
          </div>

          <Link to="/contact" className="management-btn">
            Contact Our Team <span>↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
