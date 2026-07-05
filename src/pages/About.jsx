import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/aboutContact.css";

function About() {
  return (
    <>
      <Navbar />

      <main className="about-contact-container">
        <section className="about-contact-card">
          <h1>About EventHub</h1>

          <p>
            EventHub is your place to discover events happening around you.
            From cultural celebrations and music nights to workshops, sports,
            exhibitions, and community gatherings, you can find experiences
            that match your interests.
          </p>

          <p>
            Our goal is to make event discovery simple. Browse upcoming events,
            check dates and locations, read full event details, and save the
            events you would like to attend.
          </p>

          <h2>Discover Something New</h2>

          <p>
            Whether you are looking for a creative workshop, a live performance,
            a local festival, or an educational session, EventHub helps you
            explore different activities in one place.
          </p>

          <h2>Plan Your Next Experience</h2>

          <p>
            Use the search and filter options to quickly find events that fit
            your schedule and interests. Add your favorite events to your
            favorites list so they are easy to find later.
          </p>

          <h2>For Event Organizers</h2>

          <p>
            EventHub also gives organizers a simple way to add, update, and
            manage event information, helping visitors stay informed with
            accurate details.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default About;