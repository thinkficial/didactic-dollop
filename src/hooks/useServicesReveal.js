import { useEffect } from "react";

export default function useServicesReveal() {
  useEffect(() => {
    const items = document.querySelectorAll(
      "[data-sv-reveal]"
    );

    if (!items.length) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("sv-visible");

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px 40px 0px",
      }
    );

    document.documentElement.classList.add("sv-js");

    items.forEach((item) => {
      observer.observe(item);
    });

    return () => {
      observer.disconnect();

      document.documentElement.classList.remove(
        "sv-js"
      );
    };
  }, []);
}