import { useEffect, useState } from "react";

export default function useContactMotion() {
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const page = document.body;

    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const reveals = document.querySelectorAll(
      "[data-contact-reveal]"
    );

    let observer;

    page.classList.add("contact-motion-ready");

    function revealAll() {
      reveals.forEach((element) => {
        element.classList.add("is-visible");
      });
    }

    function updatePreference() {
      setReducedMotion(preference.matches);

      if (preference.matches) {
        revealAll();
        observer?.disconnect();
      }
    }

    function updateVisibility() {
      page.classList.toggle(
        "contact-tab-hidden",
        document.hidden
      );
    }

    function revealOnFocus(event) {
      if (event.target instanceof Element) {
        event.target
          .closest("[data-contact-reveal]")
          ?.classList.add("is-visible");
      }
    }

    if (
      !preference.matches &&
      "IntersectionObserver" in window
    ) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              return;
            }

            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.1 }
      );

      reveals.forEach((element) => {
        observer.observe(element);
      });

      page.classList.add("contact-reveal-ready");
    } else {
      revealAll();
    }

    preference.addEventListener(
      "change",
      updatePreference
    );

    document.addEventListener(
      "visibilitychange",
      updateVisibility
    );

    document.addEventListener(
      "focusin",
      revealOnFocus
    );

    updatePreference();
    updateVisibility();

    return () => {
      observer?.disconnect();

      preference.removeEventListener(
        "change",
        updatePreference
      );

      document.removeEventListener(
        "visibilitychange",
        updateVisibility
      );

      document.removeEventListener(
        "focusin",
        revealOnFocus
      );

      page.classList.remove(
        "contact-motion-ready",
        "contact-reveal-ready",
        "contact-tab-hidden"
      );
    };
  }, []);

  useEffect(() => {
    const stop = paused || reducedMotion;

    document.body.classList.toggle(
      "contact-motion-paused",
      stop
    );

    if (stop) {
      document
        .querySelectorAll("[data-contact-reveal]")
        .forEach((element) => {
          element.classList.add("is-visible");
        });
    }

    return () => {
      document.body.classList.remove(
        "contact-motion-paused"
      );
    };
  }, [paused, reducedMotion]);

  return {
    paused,
    setPaused,
    reducedMotion,
  };
}