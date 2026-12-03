import { useEffect } from "react";

// Content is visible by default. Enhancement is scoped to the active page.
export default function useReveal(selector, readyClass, visibleClass = "is-visible", paused = false) {
  useEffect(() => {
    const root = document.querySelector("#main-content");
    const items = [...(root?.querySelectorAll(selector) ?? [])];
    if (!items.length) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer;
    const revealAll = () => items.forEach((item) => item.classList.add(visibleClass));
    const update = () => {
      observer?.disconnect();
      document.body.classList.remove(readyClass);
      if (paused || preference.matches || !("IntersectionObserver" in window)) {
        revealAll();
        return;
      }
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add(visibleClass);
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.08 });
      items.forEach((item) => observer.observe(item));
      document.body.classList.add(readyClass);
    };
    const revealFocused = (event) => event.target.closest?.(selector)?.classList.add(visibleClass);
    update();
    preference.addEventListener("change", update);
    root.addEventListener("focusin", revealFocused);
    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", update);
      root.removeEventListener("focusin", revealFocused);
      document.body.classList.remove(readyClass);
    };
  }, [selector, readyClass, visibleClass, paused]);
}
