import React from 'react';
import { Link } from 'react-router-dom';
import './Services.css';

const services = [
  { 
    id: 1, 
    title: 'IT Services', 
    desc: 'Innovative tech solutions for your business needs',
    extra: 'We provide cutting-edge IT consulting, software solutions, and system integration services that ensure your organization stays ahead in the digital world.'
  },
  { 
    id: 2, 
    title: 'Legal Services', 
    desc: 'Comprehensive legal support for businesses',
    extra: 'Our legal team offers expert advice on compliance, corporate law, and contracts, helping you navigate complex regulations with confidence and clarity.'
  },
  { 
    id: 3, 
    title: 'CSR Event Planners', 
    desc: 'Plan and execute impactful CSR initiatives',
    extra: 'We help companies design and organize meaningful Corporate Social Responsibility (CSR) events that make a real difference in communities and society.'
  },
  { 
    id: 4, 
    title: 'Recruitment', 
    desc: 'Connecting talent with opportunity',
    extra: 'Our recruitment experts streamline your hiring process with targeted sourcing, screening, and placement to ensure you find the best fit for every role.'
  },
  { 
    id: 5, 
    title: 'Careers', 
    desc: 'Explore growth and development opportunities',
    extra: 'Join our team of passionate professionals dedicated to innovation, collaboration, and excellence. Discover how your career can grow with us.'
  },
  { 
    id: 6, 
    title: 'Souvenir Services', 
    desc: 'Customized souvenirs for every occasion',
    extra: 'We design and deliver high-quality corporate and event souvenirs that leave lasting impressions and strengthen your brand identity.'
  },
];

function Services() {
  return (
    <div className="services-section">
      <div className="container text-center" data-aos="fade-up">
        <h2 className="section-title mb-5">Our Services</h2>
        <div className="row justify-content-center">
          {services.map(service => (
            <div key={service.id} className="col-md-4 mb-4" data-aos="zoom-in">
              <div className="service-card shadow-lg">
                <div className="card-body">
                  <h5 className="card-title fw-bold">{service.title}</h5>
                  <p className="card-desc">{service.desc}</p>
                  <p className="card-extra">{service.extra}</p>
                  <Link to={`/services/${service.id}`} className="btn btn-glow mt-3">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;
