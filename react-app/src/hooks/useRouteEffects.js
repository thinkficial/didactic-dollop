import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";

const titles = {
  "/": "Technology, engineering & digital skills",
  "/about": "About TEN", "/services": "Our services", "/academy": "TEN Academy",
  "/management": "Our people", "/contact": "Contact TEN",
};

export default function useRouteEffects() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map());
  const previous = useRef(null);
  useEffect(() => {
    const original = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => { window.history.scrollRestoration = original; };
  }, []);
  useLayoutEffect(() => {
    const { key, hash, pathname } = location;
    document.title = `${titles[pathname.replace(/\/+$/, "") || "/"] ?? "Page not found"} | Thinkficial Engineering Network`;
    const saved = positions.current.get(key);
    const isNewPage = previous.current !== pathname;
    previous.current = pathname;
    if (navigationType === "POP" && saved) {
      window.scrollTo({ left: saved.x, top: saved.y, behavior: "instant" });
    } else if (hash) {
      let id;
      try { id = decodeURIComponent(hash.slice(1)); } catch { id = hash.slice(1); }
      const target = document.getElementById(id);
      target?.scrollIntoView({ behavior: "instant", block: "start" });
      if (target && target !== document.body) {
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    if (isNewPage && !hash && navigationType !== "POP") {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
    // Ignore scroll events emitted by DOM replacement after history has already moved.
    const save = () => {
      if ((window.history.state?.key ?? "default") === key) {
        positions.current.set(key, { x: window.scrollX, y: window.scrollY });
      }
    };
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [location, navigationType]);
}
