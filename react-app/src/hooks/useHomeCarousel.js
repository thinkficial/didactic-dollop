import { useCallback, useEffect, useRef, useState } from "react";

export default function useHomeCarousel(prefersReducedMotion) {
  const trackRef = useRef(null);

  const [controlsVisible, setControlsVisible] = useState(false);

  const [previousDisabled, setPreviousDisabled] = useState(true);

  const [nextDisabled, setNextDisabled] = useState(true);

  const [status, setStatus] = useState("");

  // Calculate slider position and button availability.
  const updateSlider = useCallback(() => {
    const track = trackRef.current;

    if (!track) return;

    const cards = [...track.querySelectorAll(".home-service-card")];

    if (!cards.length) return;

    const limit = Math.max(0, track.scrollWidth - track.clientWidth);

    const edgeTolerance = 3;

    const hasOverflow = limit > 3;

    setControlsVisible(hasOverflow);

    setPreviousDisabled(!hasOverflow || track.scrollLeft <= edgeTolerance);

    setNextDisabled(!hasOverflow || track.scrollLeft >= limit - edgeTolerance);

    const trackBounds = track.getBoundingClientRect();

    const visibleCards = cards
      .map((card, index) => ({
        index,
        bounds: card.getBoundingClientRect(),
      }))
      .filter(({ bounds }) => {
        return (
          bounds.left >= trackBounds.left - 3 &&
          bounds.right <= trackBounds.right + 3
        );
      });

    const first = visibleCards[0]?.index ?? 0;

    const last = visibleCards.at(-1)?.index ?? first;

    const message =
      first === last
        ? `${first + 1} of ${cards.length}`
        : `${first + 1}–${last + 1} of ${cards.length}`;

    setStatus(message);
  }, []);

  // Observe scrolling and resizing.
  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    let animationFrame = 0;

    const scheduleUpdate = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(updateSlider);
    };

    track.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });

    const resizeObserver =
      "ResizeObserver" in window ? new ResizeObserver(scheduleUpdate) : null;

    if (resizeObserver) {
      resizeObserver.observe(track);
    } else {
      window.addEventListener("resize", scheduleUpdate);
    }

    scheduleUpdate();

    return () => {
      track.removeEventListener("scroll", scheduleUpdate);

      resizeObserver?.disconnect();

      if (!resizeObserver) {
        window.removeEventListener("resize", scheduleUpdate);
      }

      cancelAnimationFrame(animationFrame);
    };
  }, [updateSlider]);

  // Move the slider one card forward or backward.
  const slide = useCallback(
    (direction) => {
      const track = trackRef.current;

      const firstCard = track?.querySelector(".home-service-card");

      if (!track || !firstCard) return;

      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;

      const distance = firstCard.getBoundingClientRect().width + gap;

      track.scrollBy({
        left: distance * direction,
        behavior: prefersReducedMotion ? "instant" : "smooth",
      });
    },
    [prefersReducedMotion],
  );

  // Allow keyboard navigation on the slider container.
  const handleTrackKeyDown = (event) => {
    if (event.target !== event.currentTarget) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      slide(-1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      slide(1);
    }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const track = trackRef.current;
      track?.scrollTo({ left: event.key === "Home" ? 0 : track.scrollWidth,
        behavior: prefersReducedMotion ? "instant" : "smooth" });
    }
  };

  return {
    trackRef,
    controlsVisible,
    previousDisabled,
    nextDisabled,
    status,
    slide,
    handleTrackKeyDown,
  };
}
