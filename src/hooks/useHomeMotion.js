import { useEffect, useRef, useState } from "react";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export default function useHomeMotion() {
  // Tracks whether the user manually paused animations.
  const [manuallyPaused, setManuallyPaused] = useState(false);

  // Detects the device's reduced-motion preference.
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia(reducedMotionQuery).matches,
  );

  // Stores the scroll-reveal observer.
  const observerRef = useRef(null);

  // Listen for changes to the user's motion preference.
  useEffect(() => {
    const mediaQuery = window.matchMedia(reducedMotionQuery);

    const handleChange = (event) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  // Initialize the original Home scroll-reveal effects.
  useEffect(() => {
    const home = document.body;

    const revealElements = [...home.querySelectorAll("[data-reveal]")];

    const network = home.querySelector(".home-network");

    home.classList.add("home-motion-ready");

    const handleAnimationEnd = (event) => {
      if (event.animationName === "home-network-enter") {
        home.classList.remove("home-enter");
      }
    };

    const handleFocusIn = (event) => {
      if (event.target instanceof Element) {
        event.target.closest("[data-reveal]")?.classList.add("is-visible");
      }
    };

    if (!prefersReducedMotion && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        {
          threshold: 0.12,
        },
      );

      observerRef.current = observer;

      home.classList.add("home-reveal-ready", "home-enter");

      revealElements.forEach((element) => {
        observer.observe(element);
      });

      network?.addEventListener("animationend", handleAnimationEnd);

      home.addEventListener("focusin", handleFocusIn);
    } else {
      // Make all content visible when animations are reduced.
      revealElements.forEach((element) => {
        element.classList.add("is-visible");
      });
    }

    return () => {
      observerRef.current?.disconnect();
      observerRef.current = null;

      network?.removeEventListener("animationend", handleAnimationEnd);

      home.removeEventListener("focusin", handleFocusIn);

      home.classList.remove(
        "home-motion-ready",
        "home-reveal-ready",
        "home-enter",
      );
    };
  }, [prefersReducedMotion]);

  // Synchronize pause state and browser-tab visibility.
  useEffect(() => {
    const home = document.body;

    const updateMotion = () => {
      const paused = manuallyPaused || prefersReducedMotion;

      home.classList.toggle("home-motion-paused", paused);

      home.classList.toggle("home-tab-hidden", document.hidden);

      document.documentElement.classList.toggle(
        "shared-motion-paused",
        paused || document.hidden,
      );

      if (paused) {
        home.classList.remove("home-enter");

        home.querySelectorAll("[data-reveal]").forEach((element) => {
          element.classList.add("is-visible");
        });

        observerRef.current?.disconnect();
      }
    };

    document.addEventListener("visibilitychange", updateMotion);

    updateMotion();

    return () => {
      document.removeEventListener("visibilitychange", updateMotion);

      home.classList.remove("home-motion-paused", "home-tab-hidden");

      document.documentElement.classList.remove("shared-motion-paused");
    };
  }, [manuallyPaused, prefersReducedMotion]);

  return {
    manuallyPaused,
    setManuallyPaused,
    prefersReducedMotion,
  };
}
