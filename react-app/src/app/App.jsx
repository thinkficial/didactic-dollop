import { Link, Navigate, Route, Routes, useLocation } from "react-router";

import SiteLayout from "../components/layout/SiteLayout.jsx";

import HomePage from "../pages/Home/HomePage.jsx";
import AboutPage from "../pages/About/AboutPage.jsx";
import ServicesPage from "../pages/Services/ServicesPage.jsx";
import AcademyPage from "../pages/Academy/AcademyPage.jsx";
import ManagementPage from "../pages/Management/ManagementPage.jsx";
import ContactPage from "../pages/Contact/ContactPage.jsx";

function LegacyRedirect({ to }) {
  const { hash, search } = useLocation();
  return <Navigate to={`${to}${search}${hash}`} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />

        <Route path="about" element={<AboutPage />} />

        <Route path="services" element={<ServicesPage />} />

        <Route path="academy" element={<AcademyPage />} />

        <Route path="management" element={<ManagementPage />} />

        <Route path="contact" element={<ContactPage />} />

        {/* Preserve redirects from the old HTML URLs */}
        <Route path="index.html" element={<LegacyRedirect to="/" />} />

        <Route path="about.html" element={<LegacyRedirect to="/about" />} />

        <Route
          path="services.html"
          element={<LegacyRedirect to="/services" />}
        />

        <Route
          path="academy.html"
          element={<LegacyRedirect to="/academy" />}
        />

        <Route
          path="management.html"
          element={<LegacyRedirect to="/management" />}
        />

        <Route
          path="contact.html"
          element={<LegacyRedirect to="/contact" />}
        />

        <Route
          path="*"
          element={
            <section className="not-found">
              <h1>404 — Page Not Found</h1>
              <p>The requested page does not exist.</p>
              <Link className="btn" to="/">Return to Home</Link>
            </section>
          }
        />
      </Route>
    </Routes>
  );
}
