import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './ServiceDetail.css';

const serviceData = {
  1: { 
    title: 'IT Services', 
    details: `Our IT services cover everything from software development to infrastructure management. We provide tailored technology solutions that drive efficiency, innovation, and security.`,
    extra: `With our team of experts, we help you optimize digital workflows, implement cloud solutions, and maintain scalable IT systems that support your business growth.`
  },
  2: { 
    title: 'Legal Services', 
    details: `Our legal experts deliver end-to-end corporate support, from drafting agreements to ensuring compliance with industry regulations.`,
    extra: `We focus on providing practical legal strategies to protect your business interests and enable sustainable growth with transparency and integrity.`
  },
  3: { 
    title: 'CSR Event Planners', 
    details: `We specialize in organizing impactful CSR initiatives that align with your organization’s values and goals.`,
    extra: `From community outreach programs to sustainable development projects, we help create meaningful experiences that build your brand’s social responsibility image.`
  },
  4: { 
    title: 'Recruitment', 
    details: `Our recruitment services are designed to help organizations attract and retain top talent.`,
    extra: `We offer customized hiring solutions, from job profiling to onboarding, ensuring your team is built for long-term success.`
  },
  5: { 
    title: 'Careers', 
    details: `We offer exciting opportunities for individuals passionate about innovation, collaboration, and excellence.`,
    extra: `Join a dynamic environment that values your skills and supports your personal and professional development.`
  },
  6: { 
    title: 'Souvenir Services', 
    details: `We create personalized corporate and event souvenirs that make your occasions memorable.`,
    extra: `Our creative team ensures each product reflects your brand identity, combining design, quality, and customization to perfection.`
  },
};

function ServiceDetail() {
  const { id } = useParams();
  const service = serviceData[id];

  return (
    <div className="service-detail" data-aos="fade-up">
      <div className="container text-center">
        <h2 className="detail-title" data-aos="fade-right">{service?.title}</h2>
        <p className="detail-desc" data-aos="fade-left">{service?.details}</p>
        <p className="detail-extra" data-aos="zoom-in">{service?.extra}</p>
        <Link to="/services" className="btn btn-glow mt-4">Back to Services</Link>
      </div>
    </div>
  );
}

export default ServiceDetail;
