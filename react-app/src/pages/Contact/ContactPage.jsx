import { useRef, useState } from "react";
import { Link, useOutletContext } from "react-router";

import { buildContactDrafts, validateContact } from "../../data/contact.js";
import useContactMotion from "../../hooks/useContactMotion.js";
import "../../styles/contact.css";

export default function ContactPage() {
  const formRef = useRef(null);

  const { contactDraft: formData, setContactDraft: setFormData } = useOutletContext();
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState({});
  const [draft, setDraft] = useState(null);
  const { paused, setPaused, reducedMotion } = useContactMotion();

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
    setStatus("");
    setDraft(null);
  }

  function prepareDraft(channel) {
    const nextErrors = validateContact(formData);
    setErrors(nextErrors);
    setDraft(null);
    if (Object.keys(nextErrors).length) {
      setStatus("Please correct the highlighted fields before preparing your draft.");
      formRef.current.elements.namedItem(Object.keys(nextErrors)[0])?.focus();
      return;
    }
    const url = buildContactDrafts(formData)[channel];
    setDraft({ channel, url });
    setStatus(channel === "email"
      ? "Your email draft is ready. Review and send it in your email app. If it did not open, use the link below."
      : "Your WhatsApp draft is ready. Review and press Send in WhatsApp. If it did not open, use the link below.");
    if (channel === "email") {
      // A real link also allows the browser and assistive technology to handle the protocol.
      const link = document.createElement("a");
      link.href = url;
      link.click();
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  function handleEmailSubmit(event) {
    event.preventDefault();
    prepareDraft("email");
  }

  function handleWhatsAppClick() { prepareDraft("whatsapp"); }
  return (
    <>
      {/* CONTACT ICONS */}
      <svg
      className="contact-icons"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <symbol id="icon-diagonal" viewBox="0 0 24 24">
          <path d="M6 18 18 6M6 6h12v12" />
        </symbol>
        <symbol id="icon-arrow" viewBox="0 0 24 24">
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </symbol>
        <symbol id="icon-mail" viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </symbol>
        <symbol id="icon-phone" viewBox="0 0 24 24">
          <path
            d="m7 3 3 5-3 3c2 3 3 4 6 6l3-3 5 3c-1 4-3 5-6 4C9 19 5 15 3 9 2 6 3 4 7 3Z"
          />
        </symbol>
        <symbol id="icon-chat" viewBox="0 0 24 24">
          <path
            d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5Z"
          />
          <path d="M8 10h8m-8 4h5" />
        </symbol>
        <symbol id="icon-check" viewBox="0 0 24 24">
          <path d="m5 12 4 4L19 6" />
        </symbol>
      </defs>
    </svg>

      {/* CONTACT HERO */}
      <section className="contact-hero" aria-labelledby="contact-heading">
        <div className="contact-container contact-hero-layout">
          <div className="contact-hero-copy">
            <p className="contact-intro">
              <span aria-hidden="true"></span> Contact TEN
            </p>
            <h1 id="contact-heading">Let’s Start<br />Something Great</h1>
            <p className="contact-hero-description">
              A project to bring to life. A challenge to think through. A skill
              you’re ready to learn. It all starts with a conversation.
            </p>
            <a className="contact-hero-link" href="#enquiry-form"
              >Tell us what’s on your mind
              <svg aria-hidden="true"><use href="#icon-arrow" /></svg
            ></a>
          </div>
          <div className="contact-hero-art" aria-hidden="true">
            <div className="contact-orbit">
              <span className="contact-orbit-ring"></span
              ><span className="contact-orbit-inner"></span
              ><span className="contact-orbit-center">
                <svg className="contact-orbit-icon contact-orbit-icon-chat">
                  <use href="#icon-chat" />
                </svg>
                <svg className="contact-orbit-icon contact-orbit-icon-mail">
                  <use href="#icon-mail" />
                </svg>
                <svg className="contact-orbit-icon contact-orbit-icon-phone">
                  <use href="#icon-phone" />
                </svg>
              </span>
            </div>
            <p>Let’s Connect The Dots</p>
          </div>
        </div>
        <div className="contact-container contact-hero-bottom">
          <p>Technology. Training. Possibilities.</p>
          <button
            className="contact-motion-toggle"
            type="button"
            aria-pressed={paused}
            hidden={reducedMotion}
            onClick={() => setPaused((previous) => !previous)}
          >
            <span aria-hidden="true" data-motion-symbol=""
            >
            {paused ? "▶" : "Ⅱ"}
            </span
            ><span data-motion-label="">
              {paused ?  "Resume animation" : "Pause animation"}
              </span>
          </button>
        </div>
      </section>

      {/* CONTACT INFORMATION AND FORM */}
      <section
        className="contact-enquiry contact-section"
        aria-labelledby="enquiry-heading"
      >
        <div className="contact-container contact-enquiry-layout">
          <div className="contact-information" data-contact-reveal>
            <span className="contact-section-kicker">A Direct Connection</span>
            <h2 id="enquiry-heading">
              Good Ideas Deserve<br />A Real Conversation
            </h2>
            <p className="contact-information-intro">
              Choose the way that works for you. We’re here to talk about your
              next step.
            </p>
            <div className="contact-methods">
              <a
                className="contact-method"
                href="mailto:thinkficialengineeringnetwork@gmail.com"
                ><span className="contact-method-icon"
                  ><svg aria-hidden="true"><use href="#icon-mail" /></svg></span
                ><span className="contact-method-copy"
                  ><strong>Email Our Team</strong
                  ><span>thinkficialengineeringnetwork@gmail.com</span></span
                ><svg className="contact-method-arrow" aria-hidden="true">
                  <use href="#icon-diagonal" /></svg
              ></a>
              <a className="contact-method" href="tel:+2349063577772"
                ><span className="contact-method-icon"
                  ><svg aria-hidden="true">
                    <use href="#icon-phone" /></svg></span
                ><span className="contact-method-copy"
                  ><strong>Call</strong><span>+234 906 357 7772</span></span
                ><svg className="contact-method-arrow" aria-hidden="true">
                  <use href="#icon-diagonal" /></svg
              ></a>
              <a
                className="contact-method"
                href="https://wa.me/2349082965308"
                target="_blank"
                rel="noopener noreferrer"
                ><span className="contact-method-icon"
                  ><svg aria-hidden="true"><use href="#icon-chat" /></svg></span
                ><span className="contact-method-copy"
                  ><strong>Chat On WhatsApp</strong
                  ><span>+234 908 296 5308</span></span
                ><svg className="contact-method-arrow" aria-hidden="true">
                  <use href="#icon-diagonal" /></svg
              ></a>
            </div>
            <aside className="contact-start-note">
              <span className="contact-note-mark" aria-hidden="true">✳</span>
              <h3>Still Finding Your Direction?</h3>
              <p>
                Explore what we do, or find a new starting point with TEN
                Academy.
              </p>
              <div>
                <Link to="/services"
                  >Our Services
                  <svg aria-hidden="true"><use href="#icon-arrow" /></svg></Link
                ><Link to="/academy"
                  >TEN Academy
                  <svg aria-hidden="true"><use href="#icon-arrow" /></svg
                ></Link>
              </div>
            </aside>
          </div>
          <div className="contact-form-panel" id="enquiry-form" tabIndex={-1}>
            <div className="contact-form-heading">
              <span className="contact-section-kicker">Your Next Step</span
              ><span className="contact-form-emblem" aria-hidden="true"
                ><svg><use href="#icon-mail" /></svg
              ></span>
            </div>
            <h2>Tell Us A Little<br />About Your Idea</h2>
            <p className="contact-form-intro" id="form-instructions">
              Fill in your details, then choose where to prepare your message.
              All fields are required.
            </p>
            <noscript
              ><p className="contact-no-js">
                To prepare a message here, enable JavaScript. You can also use
                the direct email, phone or WhatsApp links on this page.
              </p></noscript
            >
            <form
              ref={formRef}
              id="contactForm"
              className="contact-form"
              aria-describedby="form-instructions draft-note"
              noValidate
              onSubmit={handleEmailSubmit}
            >
              <div className="contact-field-row">
                <div className="contact-field">
                  <label htmlFor="name">Full Name</label
                  ><input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-errormessage={errors.name ? "name-error" : undefined}
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  {errors.name && <p className="contact-field-error" id="name-error">{errors.name}</p>}
                </div>
                <div className="contact-field">
                  <label htmlFor="email">Email Address</label
                  ><input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-errormessage={errors.email ? "email-error" : undefined}
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  {errors.email && <p className="contact-field-error" id="email-error">{errors.email}</p>}
                </div>
              </div>
              <div className="contact-field">
                <label htmlFor="phone">Phone Number</label
                ><input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={35}
                  placeholder="Include your country code"
                  required
                  aria-invalid={Boolean(errors.phone)}
                    aria-errormessage={errors.phone ? "phone-error" : undefined}
                    value={formData.phone}
                  onChange={handleChange}
                />
                  {errors.phone && <p className="contact-field-error" id="phone-error">{errors.phone}</p>}
              </div>
              <div className="contact-field">
                <label htmlFor="message">What do you have in mind?</label
                ><textarea
                  id="message"
                  name="message"
                  rows="5"
                  maxLength={2000}
                  placeholder="Tell us about your project, training enquiry or the challenge you’d like help with…"
                  aria-describedby="message-hint message-count"
                  required
                  aria-invalid={Boolean(errors.message)}
                    aria-errormessage={errors.message ? "message-error" : undefined}
                    value={formData.message}
                  onChange={handleChange}
                ></textarea>
                  {errors.message && <p className="contact-field-error" id="message-error">{errors.message}</p>}
                <div className="contact-message-help">
                  <span id="message-hint"
                    >A little context is a good start.</span
                  ><span id="message-count">{formData.message.length} / 2000</span>
                </div>
              </div>
              <div className="contact-form-actions">
                <button
                  className="contact-button contact-button-primary"
                  type="submit"
                >
                  Prepare Email
                  <svg aria-hidden="true">
                    <use href="#icon-mail" />
                  </svg></button
                ><button
                  className="contact-button contact-button-outline"
                  type="button"
                  id="whatsappBtn"
                  onClick={handleWhatsAppClick}
                >
                  Prepare WhatsApp
                  <svg aria-hidden="true"><use href="#icon-chat" /></svg>
                </button>
              </div>
              <p className="contact-draft-note" id="draft-note">
                <svg aria-hidden="true"><use href="#icon-check" /></svg
                ><span
                  >You’re in control. Review and send the prepared draft in your
                  email app or WhatsApp.</span
                >
              </p>
              <p
                id="formStatus"
                className="contact-form-status"
                role="status"
                aria-live="polite"
                aria-atomic="true"
              >
                {status}
              </p>
              {draft && <a className="contact-draft-link" href={draft.url}
                target={draft.channel === "whatsapp" ? "_blank" : undefined} rel="noopener noreferrer">
                Open {draft.channel === "email" ? "email" : "WhatsApp"} draft
              </a>}
            </form>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="contact-faq" aria-labelledby="faq-heading">
        <div className="contact-container contact-faq-layout">
          <div>
            <span className="contact-section-kicker">Before you say hello</span>
            <h2 id="faq-heading">A few things, made clear</h2>
          </div>
          <div className="contact-questions">
            <details>
              <summary>
                What happens when I prepare a message?<span aria-hidden="true"
                  >+</span
                >
              </summary>
              <p>
                Your details are added to a draft in your chosen email app or
                WhatsApp. Review the draft and send it there. This website does
                not send the message for you.
              </p>
            </details>
            <details>
              <summary>
                Can I ask about training?<span aria-hidden="true">+</span>
              </summary>
              <p>
                Absolutely. Tell us the skills you’re interested in and what
                you’d like to achieve. You can also
                <Link to="/academy">explore TEN Academy</Link> before getting in
                touch. Contact TEN to confirm current courses and availability.
              </p>
            </details>
            <details>
              <summary>
                What should I include in a project enquiry?<span
                  aria-hidden="true"
                  >+</span
                >
              </summary>
              <p>
                Share what you want to build or improve, who it is for, and any
                timing or requirements you already have in mind. It’s fine if
                you’re still working out the details.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
