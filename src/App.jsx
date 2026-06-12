import { Routes, Route } from "react-router-dom";
import ScrollToHash from "./components/ScrollToHash.jsx";
import Home from "./pages/Home.jsx";
import CaseStudyPage from "./pages/CaseStudyPage.jsx";

export default function App() {
  return (
    <>
      <ScrollToHash />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/improving-operations" element={<CaseStudyPage slug="improving-operations" />} />
        <Route
          path="/solving-business-problems"
          element={<CaseStudyPage slug="solving-business-problems" />}
        />
        <Route path="/contact-read-more" element={<CaseStudyPage slug="contact-read-more" />} />
      </Routes>
    </>
  );
}
