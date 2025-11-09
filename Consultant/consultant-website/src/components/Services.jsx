import React, { useState, useEffect } from "react";

const Services = () => {
  const allServices = [
    {
      title: "General Consultation",
      desc: "Comprehensive health check-ups.",
      icon: "bi-heart-pulse-fill",
    },
    {
      title: "Pediatric Care",
      desc: "Care for your little ones.",
      icon: "bi-person-heart",
    },
    {
      title: "Dental Care",
      desc: "Smile with confidence.",
      icon: "bi-brightness-high-fill",
    },
    {
      title: "Emergency Services",
      desc: "24/7 quick response team.",
      icon: "bi-hospital-fill",
    },
    {
      title: "Cardiology",
      desc: "Advanced heart care.",
      icon: "bi-heart-fill",
    },
    {
      title: "Eye Care",
      desc: "Protect and enhance your vision.",
      icon: "bi-eye-fill",
    },
  ];

  const [isLarge, setIsLarge] = useState(window.innerWidth >= 992);

  useEffect(() => {
    const handleResize = () => setIsLarge(window.innerWidth >= 992);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleServices = isLarge ? allServices : allServices.slice(0, 3);

  const [hoverIndex, setHoverIndex] = useState(null);

  return (
    <section
      className="py-5 text-center"
      style={{
        background: "linear-gradient(135deg, #e0f7fa, #e3f2fd)",
        minHeight: "50vh",
      }}
    >
      <div className="container">
        <h2 className="fw-bold mb-4 text-primary">Our Medical Services</h2>
        <p className="mb-5 text-muted">
          Providing compassionate care with cutting-edge technology.
        </p>

        <div className="row g-4 justify-content-center">
          {visibleServices.map((service, index) => (
            <div
              key={index}
              className={`col-12 col-sm-6 col-md-4 col-lg-2 d-flex justify-content-center`}
            >
              <div
                onMouseEnter={() => setHoverIndex(index)}
                onMouseLeave={() => setHoverIndex(null)}
                className="card border-0 shadow-sm h-100 p-4 w-100"
                style={{
                  maxWidth: "220px",
                  borderRadius: "20px",
                  transition: "all 0.3s ease-in-out",
                  transform:
                    hoverIndex === index ? "translateY(-8px)" : "translateY(0)",
                  boxShadow:
                    hoverIndex === index
                      ? "0 8px 25px rgba(0, 0, 0, 0.15)"
                      : "0 2px 10px rgba(0,0,0,0.05)",
                }}
              >
                <div className="text-primary fs-1 mb-3">
                  <i className={`bi ${service.icon}`}></i>
                </div>
                <h5 className="fw-semibold mb-2">{service.title}</h5>
                <p className="text-muted">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
