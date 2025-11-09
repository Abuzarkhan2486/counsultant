import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Container, Row, Col, Card } from "react-bootstrap";

const AboutPage = () => {
  return (
    <div>
      <section className="py-5 bg-light">
        <Container>
          <Row className="align-items-center text-center text-md-start">
            <Col md={6} className="mb-4 mb-md-0">
              <img
                src="https://imgs.search.brave.com/cCQnF88DvxvoeJxpr6nl_bLoyQmARNVQIDy7o7_x2UY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9oYXBweS1kb2N0/b3JzLW1hbi13b21h/bi1pc29sYXRlZC13/aGl0ZV8xNjg0MTAt/MjM1NS5qcGc_c2Vt/dD1haXNfaHlicmlk/Jnc9NzQwJnE9ODA"
                alt="Our Hospital"
                className="img-fluid w-100 rounded-4 shadow-lg"
                loading="lazy"
              />
            </Col>
            <Col md={6}>
              <h2 className="fw-bold mb-3" style={{ color: "#00c6a9" }}>
                Who We Are
              </h2>
              <p className="text-muted mb-3">
                HealthCare is a trusted name in medical excellence, serving
                patients with personalized care and modern treatment facilities.
                Our experienced team ensures every patient receives the best
                diagnosis and care possible.
              </p>
              <p className="text-muted">
                With over 10 years of excellence, 50+ doctors, and thousands of
                happy patients, we’re proud to make quality healthcare
                accessible to everyone.
              </p>
            </Col>
          </Row>
        </Container>
      </section>
      <div
        style={{
          height: "5px",
          background: "linear-gradient(90deg, #0072ff, #00c6a9)",
        }}
      ></div>
      <section className="py-5 bg-white text-center">
        <Container>
          <h2 className="fw-bold mb-4" style={{ color: "#0072ff" }}>
            Why Choose HealthCare?
          </h2>
          <p className="text-muted mx-auto mb-5" style={{ maxWidth: "700px" }}>
            We go beyond treatment — we build trust, care, and lasting
            relationships with our patients.
          </p>
          <Row className="g-4">
            {[
              {
                icon: "bi-heart-pulse",
                title: "Comprehensive Care",
                text: "All specialties under one roof — from diagnosis to recovery.",
              },
              {
                icon: "bi-people",
                title: "Experienced Doctors",
                text: "Our certified doctors ensure safe and accurate treatment.",
              },
              {
                icon: "bi-hospital",
                title: "Modern Facilities",
                text: "Equipped with cutting-edge medical technology and labs.",
              },
            ].map((item, i) => (
              <Col md={4} key={i}>
                <Card className="border-0 shadow-sm p-4 h-100">
                  <i
                    className={`bi ${item.icon} fs-1 mb-3`}
                    style={{ color: "#00c6a9" }}
                  ></i>
                  <h5 className="fw-bold mb-2">{item.title}</h5>
                  <p className="text-muted mb-0">{item.text}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <div
        style={{
          height: "5px",
          background: "linear-gradient(90deg, #00c6a9, #0072ff)",
        }}
      ></div>
      <section className="py-5 bg-light text-center">
        <Container>
          <h2 className="fw-bold mb-4" style={{ color: "#0072ff" }}>
            Meet Our Team
          </h2>
          <p className="text-muted mx-auto mb-5" style={{ maxWidth: "700px" }}>
            Our professional doctors work with dedication to provide the best
            care and a comforting experience to every patient.
          </p>
          <Row className="g-4">
            {[
              {
                img: "https://img.freepik.com/free-photo/smiling-doctor-with-stethoscope_23-2147899492.jpg",
                name: "Dr. Priya Sharma",
                role: "Cardiologist",
              },
              {
                img: "https://img.freepik.com/free-photo/confident-young-male-doctor_23-2147899875.jpg",
                name: "Dr. Rahul Mehta",
                role: "Neurologist",
              },
              {
                img: "https://img.freepik.com/free-photo/portrait-female-doctor-white-coat_23-2147899680.jpg",
                name: "Dr. Ananya Verma",
                role: "Pediatrician",
              },
            ].map((member, i) => (
              <Col md={4} key={i}>
                <Card className="border-0 shadow-sm p-3 h-100 team-card">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="rounded-4 mb-3 img-fluid"
                    style={{ height: "300px", objectFit: "cover" }}
                  />
                  <h5 className="fw-bold" style={{ color: "#00c6a9" }}>
                    {member.name}
                  </h5>
                  <p className="text-muted mb-0">{member.role}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <style>{`
        .team-card {
          transition: all 0.3s ease;
        }
        .team-card:hover {
          transform: scale(1.03);
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
        }
      `}</style>
    </div>
  );
};

export default AboutPage;
