
import { useParams, useNavigate } from "react-router-dom";

const places = [
  {
    id: 1,
    title: "Kathmandu",
    country: "Nepal",
    description: "Kathmandu is the capital city of Nepal, famous for its rich culture, temples, and historical monuments.",
    attractions: "Pashupatinath Temple, Boudhanath Stupa, Swayambhunath, Kathmandu Durbar Square",
    population: "Around 1 million (city)",
    price: 1000
  },
  {
    id: 2,
    title: "Jhapa",
    country: "Nepal",
    description: "Jhapa is a beautiful district in eastern Nepal, known for its tea gardens, green landscapes, and agriculture.",
    attractions: "Kankai Mai, Kichakbadh, Arjundhara, tea gardens",
    population: "Around 1 million (district)",
    price: 800
  },
  {
    id: 3,
    title: "Ulsan",
    country: "South Korea",
    description: "Ulsan is an industrial city in South Korea, famous for its automobile factories, beautiful beaches, and natural attractions.",
    attractions: "Daewangam Park, Ilsan Beach, Taehwagang National Garden, Jangsaengpo Whale Museum",
    population: "Around 1.1 million",
    price: 500
  }
];

function PlaceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const place = places.find(
    (item) => item.id === Number(id)
  );

  if (!place) {
    return (
      <div>
        <h1>Place Not Found!</h1>
        <button onClick={() => navigate("/")}>
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>Place Details</h1>

      <h2>ID: {place.id}</h2>
      <h2>Name: {place.title}</h2>
      <h2>Country: {place.country}</h2>

      <p><strong>Description:</strong> {place.description}</p>

      <p><strong>Famous Attractions:</strong> {place.attractions}</p>

      <p><strong>Population:</strong> {place.population}</p>

      <h3>Price: ₩{place.price}</h3>

      <button onClick={() => navigate(-1)}>
        Go Back
      </button>
    </div>
  );
}

export default PlaceDetail;
