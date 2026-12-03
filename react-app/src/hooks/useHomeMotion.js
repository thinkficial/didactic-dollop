import usePageMotion from "./usePageMotion.js";
import useReveal from "./useReveal.js";

export default function useHomeMotion() {
  const { paused, setPaused, reducedMotion } = usePageMotion("home");
  useReveal("[data-reveal]", "home-reveal-ready", "is-visible", paused);
  return { manuallyPaused: paused, setManuallyPaused: setPaused, prefersReducedMotion: reducedMotion };
}
