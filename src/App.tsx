import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// components
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

// pages, each loaded on first visit (MATCH CASE + EXTENSION EXACTLY)
const Home = lazy(() => import("./pages/home.jsx"));
const About = lazy(() => import("./pages/about.jsx"));
const Services = lazy(() => import("./pages/services.jsx"));
const Product = lazy(() => import("./pages/product.jsx"));
const Team = lazy(() => import("./pages/team.jsx"));
const Profile = lazy(() => import("./pages/Profile.jsx"));
const Buzz = lazy(() => import("./pages/Buzz.jsx"));

function App() {
  return (
    <Router>
      {/* Star background */}
      <div className="stars" />

      <Navbar />

      <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/product" element={<Product />} />
          <Route path="/team" element={<Team />} />
          <Route path="/buzz" element={<Buzz />} />

          {/* Individual team member profile */}
          <Route path="/team/:slug" element={<Profile />} />
        </Routes>
      </Suspense>

      <Footer />
    </Router>
  );
}

export default App;
