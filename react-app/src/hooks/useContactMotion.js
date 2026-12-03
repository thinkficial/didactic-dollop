import usePageMotion from "./usePageMotion.js";
import useReveal from "./useReveal.js";

export default function useContactMotion() {
  const motion = usePageMotion("contact");
  useReveal("[data-contact-reveal]", "contact-reveal-ready", "is-visible", motion.paused);
  return motion;
}
