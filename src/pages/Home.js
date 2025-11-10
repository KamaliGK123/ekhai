import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import AOS from "aos";
import "aos/dist/aos.css";
import Footer from "../components/Footer";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="home text-center" style={{ marginTop: "0" }}>
      
      <section
        className="hero-banner d-flex align-items-center justify-content-center text-white"
        style={{ paddingTop: "140px", paddingBottom: "80px" }}
      >
        <div className="container" data-aos="fade-up">
          <h1 className="display-4 fw-bold text-gradient">
            Ekhai Business Services
          </h1>
          <p className="lead">
            We provide <span className="text-primary fw-bold">IT SOLUTIONS</span>
          </p>
          <p className="text-light mx-auto" style={{ maxWidth: "700px" }}>
            Your trusted partner for recruitment, legal, and CSR event
            organization services across Andhra Pradesh, Telangana, Tamil Nadu,
            Kerala, and Dubai.
          </p>

          
          <div className="mt-4">
            <button
              className="btn btn-primary mx-2 hero-btn"
              onClick={() => navigate("/contact")}
            >
              Get Started Today
            </button>
            <button
              className="btn btn-outline-light mx-2 hero-btn"
              onClick={() => navigate("/about")}
            >
              Learn More
            </button>
          </div>

        
          <div
            className="stats d-flex justify-content-center mt-5"
            data-aos="zoom-in"
          >
            <div className="mx-4">
              <h4 className="fw-bold text-primary">5+</h4>
              <p>States</p>
            </div>
            <div className="mx-4">
              <h4 className="fw-bold text-primary">100+</h4>
              <p>Projects</p>
            </div>
            <div className="mx-4">
              <h4 className="fw-bold text-primary">24/7</h4>
              <p>Support</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="trusted-clients text-white" data-aos="zoom-in">
        <h2 className="fw-bold mb-4 text-gradient">Our Trusted Clients</h2>
        <p className="text-muted">
          We work with leading companies across industries, building
          long-lasting partnerships that drive mutual success and growth.
        </p>
        <div className="row justify-content-center mt-4">
          <div className="col-md-3">
            <h4>100+</h4>
            <p>Satisfied Clients</p>
          </div>
          <div className="col-md-3">
            <h4>80%</h4>
            <p>Repeat Business Rate</p>
          </div>
          <div className="col-md-3">
            <h4>15+</h4>
            <p>Years of Excellence</p>
          </div>
        </div>
      </section>

      <section
        className="why-choose-ekhai mt-5 py-5 text-white"
        style={{
          background: "linear-gradient(180deg, #000000 0%, #111827 100%)",
        }}
        data-aos="fade-up"
      >
        <h2
          className="fw-bold mb-4"
          style={{
            background: "linear-gradient(90deg, #e879f9, #60a5fa)",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          Why Choose Ekhai Services?
        </h2>
        <p className="text-light">
          We bring unmatched expertise, reliability, and innovation to every
          partnership.
        </p>

        <div className="container mt-4">
          <div className="row">
            {[
              {
                title: "15+ Years of Service",
                desc: "Proven track record with industry-leading expertise.",
              },
              {
                title: "Cross-Sector Expertise",
                desc: "Expertise in IT, Engineering, Manufacturing, Power, Oil & Gas.",
              },
              {
                title: "Customizable Services",
                desc: "Tailored approaches for your business needs.",
              },
              {
                title: "Social Responsibility",
                desc: "Committed to sustainable and ethical business practices.",
              },
              {
                title: "AICTE-Recognized Programs",
                desc: "Certified internship and training programs.",
              },
              {
                title: "Trusted Partnership",
                desc: "Serving enterprises, startups, and institutions globally.",
              },
            ].map((item, index) => (
              <div key={index} className="col-md-4 mb-4" data-aos="zoom-in-up">
                <div
                  className="card h-100 p-4 text-white shadow-lg border-0 rounded-4"
                  style={{
                    background:
                      "linear-gradient(145deg, rgba(20,20,20,0.95), rgba(40,40,40,0.95))",
                    transition: "transform 0.4s ease, box-shadow 0.4s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-10px)";
                    e.currentTarget.style.boxShadow =
                      "0 8px 25px rgba(96,165,250,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 12px rgba(0,0,0,0.3)";
                  }}
                >
                  <h5 className="fw-bold mb-3">{item.title}</h5>
                  <p className="text-light">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

       
        <button
          className="btn mt-5 px-4 py-2"
          style={{
            background: "linear-gradient(90deg, #60a5fa, #e879f9)",
            color: "#000",
            fontWeight: "600",
            borderRadius: "30px",
            boxShadow: "0 0 15px rgba(232,121,249,0.4)",
            transition: "all 0.3s ease",
          }}
          onClick={() => navigate("/contact")} 
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.05)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "scale(1)")
          }
        >
          Partner With Us Today
        </button>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
