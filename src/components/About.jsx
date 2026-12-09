import { useEffect } from "react";
import { Link } from "react-router";
import places from "../data/places";

function About() {
  useEffect(() => {
    document.title = "About — WanderPlaces";
  }, []);

  return (
    <section className="about-page">
      <div className="container">
        <header className="about-header">
          <span className="eyebrow">About This Guide</span>
          <h1 className="about-title">Celebrating Distinct Cultures &amp; Landscapes</h1>
          <p className="about-lead">
            WanderPlaces is a curated React travel guide highlighting three remarkable
            destinations across Nepal and South Korea—each offering its own blend of scenery,
            history, cuisine, and everyday warmth.
          </p>
        </header>

        <div className="about-story-card">
          <h2>Why These Three Destinations?</h2>
          <p>
            Travel becomes most memorable when you experience contrasting worlds side by side.
            In <strong>Kathmandu</strong>, ancient hilltop stupas and royal squares preserve
            centuries of Himalayan craftsmanship. Down in eastern Nepal, <strong>Jhapa</strong>{" "}
            unfolds into serene wetlands, lush tea gardens, and vibrant multicultural towns.
            Across Asia in South Korea, <strong>Ulsan</strong> pairs rugged East Sea cliffs and
            tranquil bamboo forests with world-class modern energy.
          </p>
          <p>
            Built with React and React Router, this website is designed to keep travel
            discovery clean, focused, and effortless—giving every destination its own dedicated
            guide without clutter or distractions.
          </p>
        </div>

        <div className="about-places-grid">
          {places.map((place) => (
            <div key={place.id} className="about-place-card">
              <span className="detail-section-label">{place.country}</span>
              <h3>{place.name}</h3>
              <p>{place.shortDescription}</p>
              <Link
                to={`/places/${place.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Open {place.name} Guide &#8599;
              </Link>
            </div>
          ))}
        </div>

        <div className="about-cta">
          <Link to="/" className="btn-primary">
            Back to Featured Destinations
          </Link>
        </div>
      </div>
    </section>
  );
}

export default About;
