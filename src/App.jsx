import { BrowserRouter, Link, Route, Routes } from "react-router";
import "./App.css";
import About from "./components/About";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import NotFound from "./components/NotFound";
import PlaceDetail from "./components/PlaceDetail";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="app-shell">
        <Navbar />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/places/:id" element={<PlaceDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="site-footer">
          <div className="container footer-inner">
            <p className="footer-brand">WanderPlaces &mdash; Simple Travel Guide</p>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/places/1">Kathmandu</Link>
              <Link to="/places/2">Jhapa</Link>
              <Link to="/places/3">Ulsan</Link>
              <Link to="/about">About</Link>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
