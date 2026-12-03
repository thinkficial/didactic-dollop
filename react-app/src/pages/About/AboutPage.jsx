
import { Link } from "react-router";
import "../../styles/about.css";
import MotionToggle from "../../components/layout/MotionToggle.jsx";

export default function AboutPage() {
  return (
    <div className="about-page">
        {/* HERO */}
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">About Us</p>

            <h1>
              Technology, Engineering and Innovation That Serve People.
            </h1>

            <p className="lead">
              Get to know Thinkficial Engineering Network and the values
              behind our work.
            </p>
            <MotionToggle page="about" />
          </div>

          {/* ORBIT ANIMATION */}
          <div className="about-orbit" aria-hidden="true">
            <div className="orbit-ring orbit-ring-one">
              <span className="orbit-particle particle-one"></span>
            </div>

            <div className="orbit-ring orbit-ring-two">
              <span className="orbit-particle particle-two"></span>
            </div>

            <div className="orbit-ring orbit-ring-three">
              <span className="orbit-particle particle-three"></span>
            </div>

            {/* Globe */}
            <div className="orbit-globe">
              <div className="globe-grid globe-grid-one"></div>
              <div className="globe-grid globe-grid-two"></div>
              <div className="globe-grid globe-grid-three"></div>
              <div className="globe-grid globe-grid-four"></div>

              <span className="globe-dot globe-dot-one"></span>
              <span className="globe-dot globe-dot-two"></span>
              <span className="globe-dot globe-dot-three"></span>
            </div>

            {/* Floating Cards */}
            <div className="orbit-info orbit-info-one">
              <span className="orbit-info-icon">⌘</span>
              <span>Thoughtful Strategy</span>
              <span className="orbit-status"></span>
            </div>

            <div className="orbit-info orbit-info-two">
              <span className="orbit-info-icon">&lt;/&gt;</span>
              <span>Practical Solutions</span>
            </div>

            <div className="orbit-info orbit-info-three">
              <span className="orbit-info-icon">✦</span>
              <span>Creative Innovation</span>
            </div>

            {/* Decorative Stars */}
            <span className="orbit-star orbit-star-one"></span>
            <span className="orbit-star orbit-star-two"></span>
            <span className="orbit-star orbit-star-three"></span>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="section">
          <div className="container about-layout">
            <div>
              <p className="eyebrow">Who We Are</p>

              <h2>Thinkficial Engineering Network</h2>

              <p>
                Thinkficial Engineering Network (TEN) is a technology-focused
                organization offering digital solutions, consultancy,
                information research and practical ICT training for individuals
                and organizations.
              </p>

              <p>
                Our approach brings together technology, creative thinking and
                continuous learning to develop useful outcomes.
              </p>
            </div>

            <div className="highlight-panel">
              <strong>Our Approach</strong>

              <p>
                Understand the need, choose the appropriate tools, deliver
                practical work and keep learning as technology evolves.
              </p>
            </div>
          </div>
        </section>

        {/* MISSION AND VISION */}
        <section className="section section-alt">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Our Direction</p>
              <h2>Mission and Vision</h2>
            </div>

            <div className="grid grid-2">
              <article className="card">
                <h3>Our Mission</h3>
                <p>
                  To promote technological and engineering development through
                  innovative solutions, practical training and technical
                  services.
                </p>
              </article>

              <article className="card">
                <h3>Our Vision</h3>
                <p>
                  To build a forward-looking network that empowers people,
                  develops technical capabilities and contributes to the
                  digital future.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* OUR VALUES */}
        <section className="section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Our Principles</p>
              <h2>Values That Guide Our Work</h2>
            </div>

            <div className="grid grid-2">
              <article className="card">
                <h3>Innovation</h3>
                <p>
                  Exploring useful ideas and technologies to solve real
                  problems.
                </p>
              </article>

              <article className="card">
                <h3>Excellence</h3>
                <p>
                  Working toward high standards in every service and learning
                  experience.
                </p>
              </article>

              <article className="card">
                <h3>Continuous Learning</h3>
                <p>
                  Building knowledge through practice, feedback and improvement.
                </p>
              </article>

              <article className="card">
                <h3>Integrity</h3>
                <p>
                  Communicating responsibly and earning trust through our
                  actions.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* CONTACT CALL TO ACTION */}
        <section className="cta">
          <div className="container">
            <div>
              <h2>Let's Build Something Useful.</h2>
              <p>Contact us about projects, partnerships or training.</p>
            </div>

            <Link className="btn btn-light" to="/contact">
              Get in Touch
            </Link>
          </div>
        </section>
    </div>
  );
}
