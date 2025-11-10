import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about-section py-5 text-white">
      <div className="container mt-5">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold display-6">
            About <span className="text-gradient">Ekhai Business Solutions</span>
          </h2>
        </div>

        <div className="row align-items-start">
          <div className="col-md-6" data-aos="fade-right">
            <h4 className="fw-bold mb-3">A Decade of Excellence</h4>
            <p className="text-light">
              EKHAI Business Solutions, headquartered in Kanyakumari, is a
              renowned firm offering comprehensive recruitment, legal, and CSR
              event organization services across{" "}
              <span className="text-highlight">
                Andhra Pradesh, Telangana, Tamil Nadu, Kerala, and Dubai.
              </span>
            </p>
            <p className="text-light">
              With a decade-long legacy, we specialize in providing tailored
              manpower solutions, particularly in IT, Engineering,
              Manufacturing, Power, Oil & Gas, and Consulting sectors.
            </p>
            <p className="text-light">
              Our remarkable{" "}
              <span className="text-highlight">80% repeat business rate</span>{" "}
              underscores our commitment to client satisfaction.
            </p>
          </div>

          <div className="col-md-6" data-aos="fade-left">
            <div className="row g-3">
              <div className="col-6">
                <div className="info-card">
                  <h4>15+</h4>
                  <p>Years of Service</p>
                </div>
              </div>
              <div className="col-6">
                <div className="info-card">
                  <h4>80%</h4>
                  <p>Repeat Business</p>
                </div>
              </div>
              <div className="col-6">
                <div className="info-card">
                  <h4>5</h4>
                  <p>Service Regions</p>
                </div>
              </div>
              <div className="col-6">
                <div className="info-card">
                  <h4>6</h4>
                  <p>Core Sectors</p>
                </div>
              </div>
            </div>

            <div className="expertise-box mt-4">
              <h5 className="fw-bold">Our Expertise</h5>
              <ul className="list-unstyled mt-2">
                <li>• IT & Engineering Solutions</li>
                <li>• Manufacturing & Power Sector</li>
                <li>• Oil & Gas Consulting</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
