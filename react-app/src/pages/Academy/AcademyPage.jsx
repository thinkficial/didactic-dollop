
import { Link } from "react-router";
import "../../styles/pages.css";
import "../../styles/academy.css";
import MotionToggle from "../../components/layout/MotionToggle.jsx";

export default function AcademyPage() {
  return (
    <>
      {/* ACADEMY HERO */}
      <section className="page-hero academy-hero">
        <div className="container academy-hero-layout">

          {/* LEFT SIDE */}
          <div className="academy-hero-copy">
            <p className="eyebrow academy-kicker">
              THINKFICIAL ACADEMY
            </p>

            <h1>
              Learn technology skills
              <span>for the future.</span>
            </h1>

            <p className="lead">
              Discover practical training in programming, design, data,
              digital marketing and more. Turn knowledge into real-world skills.
            </p>

            <div className="btn-row academy-actions">
              <Link className="btn btn-light" to="/contact">
                Enquire About Training
                <span aria-hidden="true">↗</span>
              </Link>

              <a className="btn academy-btn-outline" href="#academy-courses">
                Explore Courses
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="academy-hero-meta">
              <strong>01 — 16</strong>
              <span>LEARN • CREATE • INNOVATE</span>
            </div>
          </div>

          {/* RIGHT SIDE: ANIMATED RINGS */}
          <div
            className="academy-visual"
            aria-hidden="true"
          >
            <div className="academy-orbit orbit-one"></div>
            <div className="academy-orbit orbit-two"></div>
            <div className="academy-orbit orbit-three"></div>

            <div className="academy-emblem">
              <strong>TEN</strong>
              <span>ACADEMY</span>
            </div>

            <div className="academy-float-tag tag-one">
              Digital skills ↗
            </div>

            <div className="academy-float-tag tag-two">
              Future ready ↗
            </div>
          </div>
        </div>

        <div className="container academy-hero-bottom">
          <span>BUILT AROUND YOUR AMBITION</span>
          <MotionToggle page="academy" />
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* MOVING HEADLINE STRIP */}
      <section className="academy-ticker" aria-label="Academy training areas">
        <div className="academy-ticker-track">
          <div className="academy-ticker-group">
            <span>WEB DEVELOPMENT</span>
            <span>✦</span>
            <span>CYBERSECURITY</span>
            <span>✦</span>
            <span>PYTHON PROGRAMMING</span>
            <span>✦</span>
            <span>DATA ANALYSIS</span>
            <span>✦</span>
            <span>GRAPHIC DESIGN</span>
            <span>✦</span>
          </div>

          {/* DUPLICATE FOR CONTINUOUS ANIMATION */}
          <div className="academy-ticker-group" aria-hidden="true">
            <span>WEB DEVELOPMENT</span>
            <span>✦</span>
            <span>CYBERSECURITY</span>
            <span>✦</span>
            <span>PYTHON PROGRAMMING</span>
            <span>✦</span>
            <span>DATA ANALYSIS</span>
            <span>✦</span>
            <span>GRAPHIC DESIGN</span>
            <span>✦</span>
          </div>
        </div>
      </section>
      {/* ABOUT THE ACADEMY */}
      <section className="section">
        <div className="container about-layout">
          <div>
            <p className="eyebrow">About the academy</p>
            <h2>Skills grow through practice.</h2>

            <p>
              Thinkficial Academy provides training in technology and modern ICT
              tools. Our course offerings cover beginner-friendly subjects and
              more specialized fields.
            </p>

            <p>
              Contact the academy to confirm current availability, fees,
              schedules and entry requirements before enrolling.
            </p>
          </div>

          <div className="highlight-panel">
            <strong>Areas of learning</strong>
            <ul className="check-list">
              <li>Programming and web development</li>
              <li>Data and emerging technologies</li>
              <li>Creative and digital-media skills</li>
              <li>Computer literacy and ICT</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ACADEMY COURSES */}
      <section className="section section-alt" id="academy-courses">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Courses</p>
            <h2>Explore our training areas</h2>
            <p>
              These subjects are listed in the source project. Contact us to
              verify which courses are currently running.
            </p>
          </div>

          <div className="grid grid-3">
            <article className="card course-card">
              <span className="course-label">Course 01</span>
              <h3>Front-End Web Development</h3>
              <p>Build responsive websites and interactive web interfaces.</p>
            </article>

            <article className="card course-card">
              <span className="course-label">Course 02</span>
              <h3>Scratch Programming</h3>
              <p>Understand programming fundamentals through visual projects.</p>
            </article>

            <article className="card course-card">
              <span className="course-label">Course 03</span>
              <h3>Python Programming</h3>
              <p>Learn Python basics and create practical programs.</p>
            </article>

            <article className="card course-card">
              <span className="course-label">Course 04</span>
              <h3>Back-End Development</h3>
              <p>Explore server-side development and web application logic.</p>
            </article>

            <article className="card course-card">
              <span className="course-label">Course 05</span>
              <h3>Flutter Development</h3>
              <p>Learn mobile application development fundamentals.</p>
            </article>

            <article className="card course-card">
              <span className="course-label">Course 06</span>
              <h3>Data Analysis</h3>
              <p>Work with data to uncover patterns and communicate insights.</p>
            </article>

            <article className="card course-card">
              <span className="course-label">Course 07</span>
              <h3>Machine Learning</h3>
              <p>Explore introductory concepts behind data-driven systems.</p>
            </article>

            <article className="card course-card">
              <span className="course-label">Course 08</span>
              <h3>Cybersecurity</h3>
              <p>
                Learn the fundamentals of protecting digital systems and
                information.
              </p>
            </article>

            <article className="card course-card">
              <span className="course-label">Course 09</span>
              <h3>Graphic Design</h3>
              <p>Develop visual design skills for digital and print work.</p>
            </article>

            <article className="card course-card">
              <span className="course-label">Course 10</span>
              <h3>Animation</h3>
              <p>Explore techniques for creating animated visual content.</p>
            </article>

            <article className="card course-card">
              <span className="course-label">Course 11</span>
              <h3>Content Creation</h3>
              <p>Plan and produce content for digital platforms.</p>
            </article>

            <article className="card course-card">
              <span className="course-label">Course 12</span>
              <h3>Digital Marketing</h3>
              <p>
                Understand online channels and practical promotional strategies.
              </p>
            </article>

            <article className="card course-card">
              <span className="course-label">Course 13</span>
              <h3>Social Media Applications</h3>
              <p>
                Use social platforms effectively for communication and business.
              </p>
            </article>

            <article className="card course-card">
              <span className="course-label">Course 14</span>
              <h3>Computer Fundamentals</h3>
              <p>Develop essential computer and productivity skills.</p>
            </article>

            <article className="card course-card">
              <span className="course-label">Course 15</span>
              <h3>ICT Training</h3>
              <p>
                Build practical knowledge of everyday information technologies.
              </p>
            </article>

            <article className="card course-card">
              <span className="course-label">Course 16</span>
              <h3>Blockchain Development</h3>
              <p>
                Explore the foundations of blockchain systems and applications.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="cta">
        <div className="container">
          <div>
            <h2>Ready to start learning?</h2>
            <p>Ask about available classes and how to enrol.</p>
          </div>

          <Link className="btn btn-light" to="/contact">
            Contact the Academy
          </Link>
        </div>
      </section>
    </>
  );
}
