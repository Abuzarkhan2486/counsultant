import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const HealthForm = () => {
  const [photo, setPhoto] = useState(null);
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(URL.createObjectURL(file));
    }
  };
  return (
    <div
      className="container my-5 p-4 shadow-lg bg-white rounded-4"
      style={{ maxWidth: "900px" }}
    >
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center border-bottom pb-4 mb-4 text-center text-md-start">
        <div className="mb-3 mb-md-0">
          <p className="fw-semibold text-muted">
            Hospital / Clinic Logo
            <br />
            <small>(Attach here)</small>
          </p>
        </div>
        <div>
          <h2 className="fw-bold text-primary mb-3">
            HEALTH CARD <br /> INFORMATION FORM
          </h2>
          <div
            className="border border-secondary rounded-3 mx-auto position-relative overflow-hidden"
            style={{
              width: "130px",
              height: "130px",
              background: "#f8f9fa",
            }}
          >
            {photo ? (
              <img
                src={photo}
                alt="Uploaded"
                className="w-100 h-100"
                style={{ objectFit: "cover" }}
              />
            ) : (
              <div className="d-flex align-items-center justify-content-center h-100 text-muted fw-semibold">
                PICTURE
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="position-absolute top-0 start-0 w-100 h-100 opacity-0 cursor-pointer"
            />
          </div>
        </div>
      </div>
      <form>
        <h4 className="fw-bold text-primary mb-3">
          1. Personal Details
        </h4>
        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <label className="form-label fw-semibold">Full Name</label>
            <input type="text" className="form-control" placeholder="Enter your name" />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">
              Date of Birth (DD/MM/YYYY)
            </label>
            <input type="date" className="form-control" />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Gender</label>
            <div className="d-flex gap-3 flex-wrap">
              <label><input type="radio" name="gender" className="me-1" /> Male</label>
              <label><input type="radio" name="gender" className="me-1" /> Female</label>
              <label><input type="radio" name="gender" className="me-1" /> Other</label>
            </div>
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Blood Group</label>
            <input type="text" className="form-control" placeholder="e.g., A+, O-" />
          </div>
          <div className="col-12">
            <label className="form-label fw-semibold">Marital Status</label>
            <div className="d-flex gap-3 flex-wrap">
              <label><input type="radio" name="status" className="me-1" /> Single</label>
              <label><input type="radio" name="status" className="me-1" /> Married</label>
              <label><input type="radio" name="status" className="me-1" /> Other</label>
            </div>
          </div>
        </div>
        <h4 className="fw-bold text-primary mb-3">
          2. Contact Information
        </h4>
        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <label className="form-label fw-semibold">Mobile Number</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Alternate Contact</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Email ID</label>
            <input type="email" className="form-control" />
          </div>
          <div className="col-12">
            <label className="form-label fw-semibold">Address</label>
            <textarea rows="2" className="form-control"></textarea>
          </div>
        </div>
        <h4 className="fw-bold text-primary mb-3">
          3. Identification Details
        </h4>
        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <label className="form-label fw-semibold">Aadhar / ID Number</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">
              Health Card Number (if renewal)
            </label>
            <input type="text" className="form-control" />
          </div>
        </div>
        <div className="p-3 rounded-3 bg-light border">
          <p className="text-muted mb-3">
            I hereby declare that the above information is true and correct to
            the best of my knowledge.
          </p>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-semibold">Signature</label>
              <input type="text" className="form-control" />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold">Date</label>
              <input type="date" className="form-control" />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default HealthForm;
