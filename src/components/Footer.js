import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer text-white py-5">
      <div className="container">
        <div className="row text-start">
          
          <div className="col-md-4 mb-4">
            <h4 className="text-gradient fw-bold">Ekhai Business Services</h4>
            <p className="text-muted mt-3">
              Your trusted partner for comprehensive recruitment, legal, and CSR
              event organization services across multiple regions with over a
              decade of excellence.
            </p>
            <div className="mt-3">
              <span className="footer-badge">15+ Years Experience</span>
              <span className="footer-badge">80% Repeat Business</span>
              <span className="footer-badge">Multi-State Operations</span>
            </div>
          </div>

         
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#home" className="footer-link">Home</a></li>
              <li><a href="#about" className="footer-link">About Us</a></li>
              <li><a href="#contact" className="footer-link">Contact</a></li>
            </ul>
          </div>

          
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Contact Info</h5>
            <p><strong>Headquarters:</strong> Kanyakumari</p>
            <p><strong>Service Areas:</strong> Andhra Pradesh, Telangana, Tamil Nadu, Kerala, Dubai</p>
            <p><strong>Business Focus:</strong> Recruitment & Legal Services, CSR Event Organization</p>
          </div>
        </div>

       
        <div className="core-services text-center mt-5">
          <h5 className="fw-bold mb-4">Our Core Services</h5>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            {[
              "IT & Engineering Recruitment",
              "Manufacturing Services",
              "Legal Consultation",
              "CSR Event Management",
              "Internship Programs",
              "Business Consulting",
            ].map((service, i) => (
              <span key={i} className="service-pill">{service}</span>
            ))}
          </div>
        </div>

        
        <div className="footer-bottom text-center mt-5 pt-4 border-top border-secondary">
          <p className="mb-1 text-muted">
            © 2025 Ekhai Business Services. All rights reserved.
          </p>
          <p className="small text-muted">
            Trusted by 100+ clients &nbsp;|&nbsp; ISO Certified &nbsp;|&nbsp; AICTE Recognized
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
