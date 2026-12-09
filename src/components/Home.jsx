import { useEffect } from "react";
import places from "../data/places";
import PlaceCard from "./PlaceCard";

function Home() {
  useEffect(() => {
    document.title = "WanderPlaces — Discover Nepal & South Korea";
  }, []);

  return (
    <div className="page-home">
      <section className="hero-section">
        <div className="container hero-inner">
          <span className="eyebrow">Curated Travel Guide</span>
          <h1 className="hero-title">
            Discover Timeless Places Across Nepal &amp; South Korea
          </h1>
          <p className="hero-subtitle">
            Journey from the ancient stupas of Kathmandu and the emerald tea gardens of Jhapa
            to the dramatic coastal cliffs of Ulsan.
          </p>
        </div>
      </section>

      <section className="destinations-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">Featured Destinations</span>
              <h2 className="section-heading">Three Unforgettable Places</h2>
            </div>
            <p className="section-note">
              Click any destination card or button to open its full guide in a new tab.
            </p>
          </div>

          <div className="places-grid">
            {places.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
