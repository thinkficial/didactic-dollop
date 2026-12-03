import usePageMotion from "../../hooks/usePageMotion.js";

export default function MotionToggle({ page }) {
  const { paused, setPaused, reducedMotion } = usePageMotion(page);
  return (
    <button className="motion-toggle" type="button" aria-pressed={paused}
      hidden={reducedMotion} onClick={() => setPaused((value) => !value)}>
      <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
      {paused ? "Resume animation" : "Pause animation"}
    </button>
  );
}
