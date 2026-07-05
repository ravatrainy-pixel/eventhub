import { useNavigate } from "react-router-dom";
import "../styles/home.css";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="container hero-content">
        <h1>Discover Amazing Events Near You</h1>

        <p>
          Explore Technology, Music, Art, Sports,
          Business and many more exciting events with
          EventHub.
        </p>

        <button
          onClick={() => navigate("/events")}
        >
          Explore Events
        </button>
      </div>
    </section>
  );
}

export default Hero;