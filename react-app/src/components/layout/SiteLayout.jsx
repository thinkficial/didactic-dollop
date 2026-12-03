import { useLayoutEffect, useState } from "react";
import { Outlet, useLocation } from "react-router";

import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import useRouteEffects from "../../hooks/useRouteEffects.js";

const pageClasses = {
  "/": "home-page",
  "/about": "about-page",
  "/services": "services-page",
  "/academy": "academy-page",
  "/management": "management-page",
  "/contact": "contact-page",
};

export default function SiteLayout() {
  const [contactDraft, setContactDraft] = useState({ name: "", email: "", phone: "", message: "" });
  const { pathname: routePath } = useLocation();
  const pathname = routePath.replace(/\/+$/, "") || "/";

  const pageClass = pageClasses[pathname];

  useLayoutEffect(() => {
    if (!pageClass) return;

    document.body.classList.add(pageClass);

    return () => {
      document.body.classList.remove(pageClass);
    };
  }, [pageClass]);
  useRouteEffects();

  const skipClass =
    pathname === "/"
      ? "skip-link home-skip"
      : pathname === "/contact"
        ? "skip-link contact-skip"
        : "skip-link";

  return (
    <>
      <a className={skipClass} href="#main-content">
        Skip to main content
      </a>

      <Header key={pathname} />

      <main id="main-content" tabIndex={-1}>
        <Outlet context={{ contactDraft, setContactDraft }} />
      </main>

      <Footer />
    </>
  );
}
