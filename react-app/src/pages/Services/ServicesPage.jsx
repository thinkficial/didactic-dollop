import { Link } from "react-router";
import "../../styles/services.css";
import "../../styles/style.css"
import "../../styles/pages.css"
import useServicesReveal from "../../hooks/useServicesReveal";


export default function ServicesPage() {
  useServicesReveal();

  return (
    <>
      {/* HERO SECTION */}
      <section classNameNameName="sv-hero" aria-labelledby="sv-hero-title">
        <div className="sv-gridlines" aria-hidden="true"></div>

        <div className="sv-container sv-hero-grid">
          <div className="sv-hero-copy">
            <p className="sv-kicker">
              <span className="sv-pulse" aria-hidden="true"></span>
              WHAT WE DO / TEN SERVICES
            </p>

            <h1 id="sv-hero-title">Ideas engineered <em>into impact.</em></h1>

            <p className="sv-hero-lead">
              Technology should make the next step clearer. We combine technical
              thinking, digital creativity and practical learning to help you
              build what matters.
            </p>

            <div className="sv-actions">
              <a className="sv-button sv-button-primary" href="#our-services">
                Explore our expertise
                <span aria-hidden="true">↗</span>
              </a>

              <Link className="sv-button sv-button-outline" to="/contact">
                Start a conversation
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="sv-hero-note">
              <span>01 — 05</span>
              <span>FIVE DISCIPLINES. ONE CONNECTED APPROACH.</span>
            </div>
          </div>

          {/* Animated technology visualization */}
          <div className="sv-visual" aria-hidden="true">
            <div className="sv-visual-halo"></div>
            <div className="sv-orbit sv-orbit-one"></div>
            <div className="sv-orbit sv-orbit-two"></div>
            <div className="sv-orbit sv-orbit-three"></div>

            <div className="sv-core">
              <div className="sv-core-inner">
                TEN
                <span>SERVICES</span>
              </div>
            </div>

            <div className="sv-float sv-float-top">
              <span className="sv-float-dot"></span>
              Strategy &amp; systems
            </div>

            <div className="sv-float sv-float-bottom">
              Digital solutions
              <span aria-hidden="true">↗</span>
            </div>

            <span className="sv-star sv-star-one">✳</span>
            <span className="sv-star sv-star-two">✳</span>
          </div>
        </div>

        <div className="sv-container sv-hero-bottom">
          <span>BUILT AROUND YOUR AMBITION</span>
          <a to="#our-services">
            SCROLL TO EXPLORE
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      {/* EXPERTISE TICKER */}
      <div className="sv-ticker" aria-label="Our areas of expertise">
        <div className="sv-ticker-track" aria-hidden="true">
          <span>TECHNOLOGY CONSULTING</span><b>✳</b> <span>WEB DEVELOPMENT</span
          ><b>✳</b> <span>INFORMATION RESEARCH</span><b>✳</b>
          <span>ICT TRAINING</span><b>✳</b> <span>AI SOLUTIONS</span><b>✳</b>

          <span>TECHNOLOGY CONSULTING</span><b>✳</b> <span>WEB DEVELOPMENT</span
          ><b>✳</b> <span>INFORMATION RESEARCH</span><b>✳</b>
          <span>ICT TRAINING</span><b>✳</b> <span>AI SOLUTIONS</span><b>✳</b>
        </div>
      </div>

      {/* OUR SERVICES */}
      <section
        className="sv-section sv-expertise"
        id="our-services"
        aria-labelledby="sv-services-title"
      >
        <div className="sv-container">
          <div className="sv-section-head" data-sv-reveal>
            <div>
              <p className="sv-section-label">01 / OUR EXPERTISE</p>
              <h2 id="sv-services-title">
                What can we <em>build together?</em>
              </h2>
            </div>
            <p>
              Different challenges call for different thinking. Explore our
              connected services and find the right place to begin.
            </p>
          </div>

          <div className="sv-services-grid">
            {/* SERVICE 01 */}
            <article
              className="sv-service sv-featured"
              id="technology-consulting"
              data-sv-reveal
            >
              <div className="sv-service-top">
                <span className="sv-service-index">01 / STRATEGY</span>
                <span className="sv-service-symbol" aria-hidden="true">◎</span>
              </div>

              <div className="sv-service-content">
                <h3>Technology<br />Consulting</h3>

                <p>
                  Make more informed technology decisions with guidance tailored
                  to your goals, challenges and available resources.
                </p>

                <ul>
                  <li>Technology consultation</li>
                  <li>Technical problem-solving guidance</li>
                  <li>Digital strategy and planning</li>
                  <li>Technology assessment and recommendations</li>
                </ul>

                <a to="/contact" className="sv-service-link">
                  Discuss technology consulting
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>

            {/* SERVICE 02 */}
            <article className="sv-service" id="web-development" data-sv-reveal>
              <div className="sv-service-top">
                <span className="sv-service-index">02 / DEVELOPMENT</span>
                <span className="sv-service-symbol" aria-hidden="true">⌘</span>
              </div>

              <div className="sv-service-content">
                <h3>Web Application<br />Development</h3>

                <p>
                  Establish a stronger digital presence with websites and web
                  applications designed around your users, business objectives
                  and operational needs.
                </p>

                <ul>
                  <li>Business and organizational websites</li>
                  <li>Custom web applications</li>
                  <li>Responsive, mobile-friendly interfaces</li>
                  <li>Website updates and maintenance</li>
                </ul>

                <a to="/contact" className="sv-service-link">
                  Discuss your web project
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>

            {/* SERVICE 03 */}
            <article
              className="sv-service"
              id="information-research"
              data-sv-reveal
            >
              <div className="sv-service-top">
                <span className="sv-service-index">03 / INSIGHT</span>
                <span className="sv-service-symbol" aria-hidden="true">⌕</span>
              </div>

              <div className="sv-service-content">
                <h3>Information<br />Research</h3>

                <p>
                  Turn information into useful insights through structured
                  research, information gathering and organized data that
                  support informed decisions.
                </p>

                <ul>
                  <li>Online and desk research</li>
                  <li>Information gathering and verification</li>
                  <li>Data organization and documentation</li>
                  <li>Research and information support</li>
                </ul>

                <a to="/contact" className="sv-service-link">
                  Discuss your research needs
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>

            {/* SERVICE 04 */}
            <article className="sv-service" id="ict-training" data-sv-reveal>
              <div className="sv-service-top">
                <span className="sv-service-index">04 / LEARNING</span>
                <span className="sv-service-symbol" aria-hidden="true">✳</span>
              </div>

              <div className="sv-service-content">
                <h3>ICT<br />Training</h3>

                <p>
                  Build practical digital confidence through learning designed
                  to improve computer proficiency, productivity and the
                  effective use of everyday ICT tools.
                </p>

                <ul>
                  <li>Computer literacy and practical training</li>
                  <li>Digital skills development</li>
                  <li>Productivity software and ICT tools</li>
                  <li>Training for teams and organizations</li>
                </ul>

                <a to="/contact" className="sv-service-link">
                  Enquire about ICT training
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>

            {/* SERVICE 05 */}
            <article className="sv-service sv-ai" id="ai-solutions" data-sv-reveal>
              <div className="sv-service-top">
                <span className="sv-service-index">05 / INNOVATION</span>
                <span className="sv-service-symbol" aria-hidden="true">✦</span>
              </div>

              <div className="sv-service-content">
                <h3>AI<br />Solutions</h3>

                <p>
                  Explore practical ways to use artificial intelligence to
                  support productivity, streamline workflows and approach
                  everyday tasks more effectively.
                </p>

                <ul>
                  <li>AI tools and use-case consultation</li>
                  <li>AI-assisted workflow planning</li>
                  <li>Productivity and process improvements</li>
                  <li>Practical AI skills and training</li>
                </ul>

                <a to="/contact" className="sv-service-link">
                  Discuss AI solutions
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section
        className="sv-section sv-audiences"
        id="who-we-serve"
        aria-labelledby="sv-audiences-title"
      >
        <div className="sv-container">
          <div className="sv-section-head" data-sv-reveal>
            <div>
              <p className="sv-section-label">02 / WHO WE SERVE</p>
              <h2 id="sv-audiences-title">
                Technology for <em>every ambition.</em>
              </h2>
            </div>

            <p>
              Whether you're learning, growing a business or strengthening an
              organization, we meet you where you are.
            </p>
          </div>

          <div className="sv-audience-grid">
            <article className="sv-audience" data-sv-reveal>
              <span className="sv-audience-icon" aria-hidden="true">↗</span>
              <span className="sv-audience-number">01</span>
              <h3>Individuals</h3>
              <p>
                Develop digital skills, access research support and get guidance
                with personal technology projects.
              </p>
            </article>

            <article className="sv-audience" data-sv-reveal>
              <span className="sv-audience-icon" aria-hidden="true">◈</span>
              <span className="sv-audience-number">02</span>
              <h3>Businesses</h3>
              <p>
                Build a stronger online presence and explore practical digital
                solutions that support business operations.
              </p>
            </article>

            <article className="sv-audience" data-sv-reveal>
              <span className="sv-audience-icon" aria-hidden="true">◎</span>
              <span className="sv-audience-number">03</span>
              <h3>Organizations</h3>
              <p>
                Strengthen team capabilities through ICT training, technical
                guidance and digital improvement initiatives.
              </p>
            </article>
          </div>
        </div>
      </section>
    
      
      {/* WHO WE ARE */}
      <section
        className="sv-section sv-audiences"
        id="who-we-serve"
        aria-labelledby="sv-audiences-title"
      >
        <div className="sv-container">
          <div className="sv-section-head" data-sv-reveal>
            <div>
              <p className="sv-section-label">02 / WHO WE SERVE</p>
              <h2 id="sv-audiences-title">
                Technology for <em>every ambition.</em>
              </h2>
            </div>

            <p>
              Whether you're learning, growing a business or strengthening an
              organization, we meet you where you are.
            </p>
          </div>

          <div className="sv-audience-grid">
            <article className="sv-audience" data-sv-reveal>
              <span className="sv-audience-icon" aria-hidden="true">↗</span>
              <span className="sv-audience-number">01</span>
              <h3>Individuals</h3>
              <p>
                Develop digital skills, access research support and get guidance
                with personal technology projects.
              </p>
            </article>

            <article className="sv-audience" data-sv-reveal>
              <span className="sv-audience-icon" aria-hidden="true">◈</span>
              <span className="sv-audience-number">02</span>
              <h3>Businesses</h3>
              <p>
                Build a stronger online presence and explore practical digital
                solutions that support business operations.
              </p>
            </article>

            <article className="sv-audience" data-sv-reveal>
              <span className="sv-audience-icon" aria-hidden="true">◎</span>
              <span className="sv-audience-number">03</span>
              <h3>Organizations</h3>
              <p>
                Strengthen team capabilities through ICT training, technical
                guidance and digital improvement initiatives.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* OUR PROCESS */}
      <section className="sv-section sv-process" aria-labelledby="sv-process-title">
        <div className="sv-container sv-process-layout">
          <div data-sv-reveal>
            <p className="sv-section-label">03 / HOW WE WORK</p>
            <h2 id="sv-process-title">
              A clearer path <em>from idea to action.</em>
            </h2>

            <p className="sv-process-intro">
              We focus on understanding the challenge before recommending a
              direction.
            </p>

            <Link className="sv-inline-link" to="/contact">
              Let's talk about your project
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="sv-steps">
            <div className="sv-step" data-sv-reveal>
              <span>01</span>
              <div>
                <h3>Understand</h3>
                <p>Tell us about your goals, needs and constraints.</p>
              </div>
            </div>

            <div className="sv-step" data-sv-reveal>
              <span>02</span>
              <div>
                <h3>Explore</h3>
                <p>We discuss suitable approaches and practical next steps.</p>
              </div>
            </div>

            <div className="sv-step" data-sv-reveal>
              <span>03</span>
              <div>
                <h3>Move forward</h3>
                <p>
                  Agree on a direction for your project, training or support
                  needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CONTACT CTA */}
      <section className="sv-contact" aria-labelledby="sv-contact-title">
        <div className="sv-container sv-contact-inner">
          <div data-sv-reveal>
            <p className="sv-section-label">04 / LET'S CONNECT</p>
            <h2 id="sv-contact-title">
              Your next big idea <em>starts here.</em>
            </h2>
            <p>
              Tell us what you want to achieve, the challenge you're facing or
              the service you need. We'll discuss the appropriate next steps.
            </p>
          </div>

          <a
            className="sv-contact-circle"
            to="/contact"
            aria-label="Discuss your project"
          >
            <span aria-hidden="true">↗</span>
            <strong>Discuss your project</strong>
          </a>
        </div>

        <span className="sv-contact-watermark" aria-hidden="true">
          POSSIBILITIES.
        </span>
      </section>

    </>
  );
}