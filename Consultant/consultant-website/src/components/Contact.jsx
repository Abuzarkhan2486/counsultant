import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

const Contact = () => {
  return (
    <div>
      <section
        className="py-5 mt-4 text-center text-white"
        style={{
          background: "linear-gradient(90deg, #0072ff 0%, #00c6a9 100%)",
        }}
      >
        <Container>
          <h1 className="fw-bold display-5 mb-3">Contact Us</h1>
          <p className="lead mx-auto" style={{ maxWidth: "700px" }}>
            We’d love to hear from you! Reach out for appointments, inquiries,
            or feedback.
          </p>
        </Container>
      </section>
      <section className="py-5 bg-light">
        <Container>
          <Row className="g-4 text-center text-md-start">
            {[
              {
                icon: "bi-telephone-fill",
                title: "Call Us",
                info: "+91 9876543210",
              },
              {
                icon: "bi-envelope-fill",
                title: "Email Us",
                info: "info@healthcare.com",
              },
              {
                icon: "bi-geo-alt-fill",
                title: "Visit Us",
                info: "123, Green Street, Mumbai, India",
              },
            ].map((item, i) => (
              <Col md={4} key={i}>
                <Card className="border-0 shadow-sm p-4 h-100 text-center">
                  <i
                    className={`${item.icon} fs-1 mb-3`}
                    style={{ color: "#00c6a9" }}
                  ></i>
                  <h5 className="fw-bold mb-2">{item.title}</h5>
                  <p className="text-muted mb-0">{item.info}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Contact;
