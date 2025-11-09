import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import {
  Container,
  Row,
  Col,
  Navbar,
  Nav,
  Button,
  Form,
  Card,
} from "react-bootstrap";
import HealthForm from "./HealthForm";
export default function LandingPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="w-100 overflow-hidden position-relative">
      {showForm && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{
            backgroundColor: "rgba(0,0,0,0.6)",
            zIndex: 9999,
            overflowY: "auto",
            padding: "20px",
          }}
        >
          <div
            className="position-relative bg-white p-3 p-md-4 rounded shadow-lg"
            style={{
              width: "100%",
              maxWidth: "1100px",
              margin: "auto",
              borderRadius: "12px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <button
              className="btn position-absolute top-0 end-0 m-2 fs-4 fw-bold"
              onClick={() => setShowForm(false)}
              style={{
                background: "transparent",
                border: "none",
                color: "#333",
                cursor: "pointer",
                lineHeight: "1",
              }}
            >
              ×
            </button>
            <HealthForm />
          </div>
        </div>
      )}

      <Navbar
        expand="md"
        className="py-3 shadow-sm"
        style={{
          background: "linear-gradient(90deg, #00c6a9 0%, #0072ff 100%)",
        }}
      >
        <Container>
          <Navbar.Brand
            href="#"
            className="fw-bold fs-3"
            style={{ color: "#580c96" }}
          >
            🩺 HealthCare
          </Navbar.Brand>
          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            className="bg-light"
          />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center text-center text-md-start">
              <Nav.Link href="#" className="text-white mx-md-2 fw-semibold">
                Home
              </Nav.Link>
              <Nav.Link href="#" className="text-white mx-md-2 fw-semibold">
                Services
              </Nav.Link>
              <Nav.Link href="#" className="text-white mx-md-2 fw-semibold">
                About Us
              </Nav.Link>
              <Nav.Link href="#" className="text-white mx-md-2 fw-semibold">
                Contact
              </Nav.Link>
              <div className="d-flex align-items-center justify-content-center mt-2 mt-md-0 ms-md-3">
                <i className="bi bi-telephone text-white me-2"></i>
                <span className="fw-semibold text-white">+91-987654321</span>
              </div>
              <Button
                variant="success"
                className="ms-md-3 mt-3 mt-md-0 px-3 fw-semibold text-white"
                style={{ backgroundColor: "#00c6a9", border: "none" }}
                onClick={() => setShowForm(true)}
              >
                Book Appointment
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <section
        className="py-5"
        style={{ backgroundColor: "#f8f9fa", position: "relative" }}
      >
        <Container>
          <Row className="align-items-center text-center text-md-start">
            <Col md={6} className="mb-4 mb-md-0">
              <h6 className="fw-semibold text-secondary mb-2">
                Shine Your Life With Us
              </h6>
              <h1 className="fw-bold" style={{ fontSize: "2.2rem" }}>
                For{" "}
                <span style={{ color: "#0072ff" }}>
                  Happy <span style={{ color: "#00c6a9" }}>😊</span>
                </span>{" "}
                <br />
                <span style={{ color: "#00c6a9" }}>Healthy Life</span>
              </h1>
              <p
                className="text-muted mt-3 mb-4 mx-auto mx-md-0"
                style={{ maxWidth: "480px" }}
              >
                A prominent healthcare organization with a network of 50+
                Doctors. We offer a wide range of medical services across
                various specialties.
              </p>
              <Button
                size="lg"
                style={{
                  backgroundColor: "#0072ff",
                  border: "none",
                  borderRadius: "50px",
                  padding: "0.6rem 1.5rem",
                }}
              >
                Get Started
              </Button>
            </Col>
            <Col md={6} className="text-center">
              <div
                className="mx-auto rounded-circle shadow-lg overflow-hidden"
                style={{
                  background: "white",
                  maxWidth: "350px",
                  width: "80%",
                }}
              >
                <img
                  src="https://imgs.search.brave.com/cCQnF88DvxvoeJxpr6nl_bLoyQmARNVQIDy7o7_x2UY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9oYXBweS1kb2N0/b3JzLW1hbi13b21h/bi1pc29sYXRlZC13/aGl0ZV8xNjg0MTAt/MjM1NS5qcGc_c2Vt/dD1haXNfaHlicmlk/Jnc9NzQwJnE9ODA"
                  alt="Doctors"
                  className="img-fluid"
                  loading="lazy"
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <section className="py-5 bg-white">
        <Container>
          <Card
            className="shadow-lg border-0 p-4"
            style={{
              borderRadius: "20px",
              marginTop: "-3rem",
              position: "relative",
              zIndex: 2,
            }}
          >
            <Row className="gy-4 align-items-center">
              <Col md={4}>
                <h5 className="fw-bold mb-3 text-center text-md-start">
                  Quick Appointment
                </h5>
                <div className="text-center text-md-start">
                  <p className="fw-semibold mb-1">
                    <i className="bi bi-clock text-primary me-2"></i>Opening
                    Hours
                  </p>
                  <p className="mb-0 text-muted">Mon - Fri: 8:00 - 17:00</p>
                  <p className="mb-0 text-muted">Sat - Sun: 8:00 - 15:00</p>
                </div>
              </Col>
              <Col md={8}>
                <Form>
                  <Row className="g-3">
                    <Col xs={12} md={6}>
                      <Form.Control placeholder="Your Name *" required />
                    </Col>
                    <Col xs={12} md={6}>
                      <Form.Control
                        placeholder="Your Email *"
                        type="email"
                        required
                      />
                    </Col>
                    <Col xs={12} md={6}>
                      <Form.Select required>
                        <option value="">Select a Service *</option>
                        <option>Gastroenterologists</option>
                        <option>Cardiologists</option>
                        <option>Dermatologists</option>
                        <option>Family Physicians</option>
                      </Form.Select>
                    </Col>
                    <Col xs={12} md={6}>
                      <Form.Control type="date" required />
                    </Col>
                    <Col xs={12} className="text-center text-md-end">
                      <Button
                        onClick={() => setShowForm(true)}
                        variant="success"
                        className="px-4 fw-semibold text-white"
                        style={{ backgroundColor: "#00c6a9", border: "none" }}
                      >
                        Book Now
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </Col>
            </Row>
          </Card>
        </Container>
      </section>
      <footer
        className="py-4 mt-5 text-center text-white"
        style={{
          background: "linear-gradient(90deg, #0072ff 0%, #00c6a9 100%)",
        }}
      >
        <p className="mb-0 fw-semibold">
          © {new Date().getFullYear()} HealthCare. All Rights Reserved 💙
        </p>
      </footer>
    </div>
  );
}
