import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router";
import places from "../data/places";
import DetailSection from "./DetailSection";

function PlaceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const place = places.find((item) => item.id === Number(id));
  const otherPlaces = places.filter((item) => item.id !== Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
    if (place) {
      document.title = `${place.name}, ${place.country} — WanderPlaces`;
    } else {
      document.title = "Place Not Found — WanderPlaces";
    }
  }, [place]);

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  if (!place) {
    return (
      <section className="container not-found-section">
        <div className="not-found-card">
          <span className="eyebrow">Destination Unavailable</span>
          <h1>Place Not Found</h1>
          <p>
            We could not find a destination matching ID <strong>{id}</strong>. Please choose
            one of our featured places from the homepage.
          </p>
          <button type="button" className="btn-primary" onClick={() => navigate("/")}>
            Go Home
          </button>
        </div>
      </section>
    );
  }

  return (
    <article className="place-detail-page">
      <div className="container">
        <div className="detail-top-actions">
          <button type="button" className="btn-ghost" onClick={handleGoBack}>
            &larr; Go Back
          </button>
          <Link to="/" className="detail-home-link">
            All Destinations
          </Link>
        </div>

        <header className="detail-header">
          <span className="eyebrow">{place.country}</span>
          <h1 className="detail-title">
            {place.name}, <span className="detail-country">{place.country}</span>
          </h1>
          <p className="detail-tagline">{place.tagline}</p>

          <div className="detail-meta-strip">
            <div className="meta-item">
              <span className="meta-label">Country</span>
              <span className="meta-value">{place.country}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Region</span>
              <span className="meta-value">{place.region}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Population</span>
              <span className="meta-value">{place.population}</span>
            </div>
          </div>
        </header>

        <div className="detail-hero-media">
          <img
            src={place.image}
            alt={`${place.name}, ${place.country}`}
            className="detail-hero-image"
          />
        </div>

        <section className="detail-overview-card">
          <span className="detail-section-label">Overview</span>
          <h2 className="detail-section-title">About {place.name}</h2>
          <div className="detail-paragraphs">
            {place.detailedDescription.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>

        <div className="detail-grid">
          <DetailSection label="Must-See Landmarks" title="Famous Tourist Attractions">
            <ul className="styled-list">
              {place.attractions.map((attraction) => (
                <li key={attraction.name}>
                  <strong>{attraction.name}</strong>
                  <span>{attraction.detail}</span>
                </li>
              ))}
            </ul>
          </DetailSection>

          <DetailSection label="Heritage & Community" title="Culture & Traditions">
            <p className="section-lead">{place.cultureSummary}</p>
            <ul className="bullet-list">
              {place.cultureHighlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </DetailSection>

          <DetailSection label="Culinary Highlights" title="Famous Local Food">
            <ul className="styled-list">
              {place.localFood.map((dish) => (
                <li key={dish.name}>
                  <strong>{dish.name}</strong>
                  <span>{dish.detail}</span>
                </li>
              ))}
            </ul>
          </DetailSection>

          <DetailSection label="Did You Know?" title="Interesting Facts">
            <ol className="facts-list">
              {place.interestingFacts.map((fact, index) => (
                <li key={index}>{fact}</li>
              ))}
            </ol>
          </DetailSection>
        </div>

        <section className="more-places-section">
          <h2 className="more-places-heading">Continue Exploring</h2>
          <div className="more-places-links">
            {otherPlaces.map((other) => (
              <Link
                key={other.id}
                to={`/places/${other.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="more-place-pill"
              >
                <div>
                  <span className="more-place-name">{other.name}</span>
                  <span className="more-place-country">{other.country}</span>
                </div>
                <span className="btn-arrow" aria-hidden="true">
                  &#8599;
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}

export default PlaceDetail;
