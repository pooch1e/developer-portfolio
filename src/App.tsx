/**
 * App — theme provider, persistent header and theme toggle, and the route
 * table. Pages are lazy-loaded so the home scene's Three.js code only loads
 * where it's needed.
 */
import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./provider/ThemeProvider";
import { Header, ThemeButton } from "./components/layout";

const HomeSplash = lazy(() => import("./pages/Home"));
const ProjectList = lazy(() => import("./components/projects/ProjectList"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const AboutPage = lazy(() => import("./pages/About"));

function App() {
  return (
    <ThemeProvider>
      <Header />
      <ThemeButton />
      <Suspense fallback={<div className="fixed inset-0 bg-bg-primary" />}>
        <Routes>
          <Route path="/" element={<HomeSplash />} />
          <Route path="/projects" element={<ProjectList />} />
          <Route path="/projects/:slug" element={<CaseStudy />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<Navigate to="/about" replace />} />
          <Route path="/experience" element={<Navigate to="/about" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </ThemeProvider>
  );
}

export default App;
