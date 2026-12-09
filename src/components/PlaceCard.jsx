import { Link } from "react-router";

function PlaceCard({ place }) {
  return (
    <Link
      to={`/places/${place.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="place-card"
      aria-label={`View details for ${place.name}, ${place.country} in a new tab`}
    >
      <div className="place-card-media">
        <img
          src={place.image}
          alt={`${place.name}, ${place.country}`}
          className="place-card-image"
        />
        <span className="place-card-badge">{place.country}</span>
      </div>

      <div className="place-card-content">
        <p className="place-card-country">{place.country}</p>
        <h2 className="place-card-title">{place.name}</h2>
        <p className="place-card-description">{place.shortDescription}</p>

        <div className="place-card-footer">
          <span className="btn-primary place-card-btn">
            View Details
            <span className="btn-arrow" aria-hidden="true">
              &#8599;
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}

export default PlaceCard;
