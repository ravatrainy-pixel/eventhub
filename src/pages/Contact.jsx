import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/aboutContact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    alert("Thank you! Your message has been sent.");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <>
      <Navbar />

      <main className="about-contact-container">
        <section className="about-contact-card">
          <h1>Contact Us</h1>

          <p>
            Have a question about an event or need help using EventHub? Our
            team is here to help.
          </p>

          <div className="contact-details">
            <div className="contact-detail-item">
              <h3>Email Us</h3>
              <p>support@eventhub.com</p>
            </div>

            <div className="contact-detail-item">
              <h3>Call Us</h3>
              <p>+91 98765 43210</p>
            </div>

            <div className="contact-detail-item">
              <h3>Office Hours</h3>
              <p>Monday to Saturday, 10:00 AM to 6:00 PM</p>
            </div>

            <div className="contact-detail-item">
              <h3>Address</h3>
              <p>Ahmedabad, Gujarat, India</p>
            </div>
          </div>

          <h2>Send Us a Message</h2>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="name">Your Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="6"
              placeholder="Write your message"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">Send Message</button>
          </form>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Contact;