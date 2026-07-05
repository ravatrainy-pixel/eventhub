import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function NotFound() {
  return (
    <>
      <Navbar />

      <main className="container not-found">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for does not exist.</p>

        <Link to="/">
          <button type="button">Go to Home</button>
        </Link>
      </main>

      <Footer />
    </>
  );
}

export default NotFound;