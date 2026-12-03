import { useEffect, useState } from "react";

export default function usePageMotion(prefix) {
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const update = () => {
      document.body.classList.toggle(`${prefix}-motion-paused`, paused || reducedMotion);
      document.body.classList.toggle(`${prefix}-tab-hidden`, document.hidden);
      document.documentElement.classList.toggle("shared-motion-paused", paused || reducedMotion || document.hidden);
    };
    document.body.classList.add(`${prefix}-motion-ready`);
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      document.removeEventListener("visibilitychange", update);
      document.body.classList.remove(`${prefix}-motion-ready`, `${prefix}-motion-paused`, `${prefix}-tab-hidden`);
      document.documentElement.classList.remove("shared-motion-paused");
    };
  }, [prefix, paused, reducedMotion]);
  return { paused, setPaused, reducedMotion };
}
