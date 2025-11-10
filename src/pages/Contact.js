import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-page">
      <section className="contact-header">
        <h2>Get in Touch</h2>
        <p>We would love to hear from you and help with your inquiries</p>
      </section>

      <div className="contact-container">
       
        <div className="contact-info">
          <h3>Contact Information</h3>
          <p><strong>General Enquiries:</strong><br /> info@ekhai.org</p>
          <p><strong>Call us:</strong><br /> +91 9876543210</p>
          <p><strong>Office Address:</strong><br />
            48/64-C, Ground Floor, Main Street, Metturdam, Tamilnadu, India – 636401
          </p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>

       
        <div className="contact-form">
          <h3>Send us a Message</h3>
          <form>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email" required />
            <input type="text" placeholder="Subject" />
            <textarea rows="5" placeholder="Message"></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>

      
      <section className="map-section">
        <h3>Find Us</h3>
        <iframe
          title="ekhai-location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3923.34463777603!2d78.0117!3d11.7921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babed4f0833b23f%3A0x9e06b97d9f5873a3!2sMettur%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>

      
      <section className="faq-section">
        <h3>Frequently Asked Questions</h3>
        <div className="faq-grid">
          <div className="faq-item">
            <h4>What is EKHAI Foundation?</h4>
            <p>
              EKHAI Foundation is dedicated to CSR, skilling, and healthcare initiatives
              to build stronger communities.
            </p>
          </div>

          <div className="faq-item">
            <h4>Who can benefit from EKHAI initiatives?</h4>
            <p>
              We support individuals, NGOs, and underprivileged communities through
              impactful programs.
            </p>
          </div>

          <div className="faq-item">
            <h4>What are the benefits of supporting EKHAI?</h4>
            <p>
              By partnering with EKHAI, you help create long-term sustainable impact in
              society through education and welfare.
            </p>
          </div>

          <div className="faq-item">
            <h4>Are donations to EKHAI Foundation tax-deductible?</h4>
            <p>
              Yes, donations are eligible for tax benefits under section 80G of the
              Income Tax Act, 1961.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
