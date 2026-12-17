
import { useState } from "react";
import { Link } from "react-router-dom";
import "../assets/css/contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear the field error when the user starts correcting it
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccessMessage("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "Please enter your first name";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Please enter your last name";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your number";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Please enter valid number";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter message";
    }

    setErrors(newErrors);
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    const errorMessages = Object.values(newErrors);

    if (errorMessages.length > 0) {
      alert(errorMessages.join("\n"));
      setSuccessMessage("");
      return;
    }

    setSuccessMessage("Form submitted successfully!");

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    });

    setErrors({});
  };

  return (
    <div className="body container-fluid p-0 overflow-hidden">

      {/* Contact Banner */}
      <section className="cnt-banner-section container-fluid p-0 position-relative d-flex justify-content-center align-items-center overflow-hidden">

        <img
          className="cnt-banner-img img-fluid object-fit-cover w-100"
          src="/assets/img/bg-5.png"
          alt="Contact section background banner"
        />

        <div className="overlay-cnt position-absolute top-0 start-0 w-100 h-100"></div>

        <div className="cnt-banner-container position-absolute text-white text-center d-flex flex-column justify-content-center align-items-center px-3">
          <h1 className="cnt-banner-heading m-0 fw-bold text-shadow" data-aos="fade-down">
            Contact Us
          </h1>

          <p className="cnt-banner-para m-0 mt-2 text-shadow" data-aos="fade-up">
            Complete the form to submit your inquiry or see below for more options
          </p>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="home-breadcrumb container-xxl p-2 p-lg-3">
        <nav className="breadcrumb-container" id="breadcrumb">
          <Link to="/" className="fw-semibold">
            Home
          </Link>

          <span className="fw-semibold">/</span>

          <span id="breadcrumb-current" className="fw-semibold">
            Contact Us
          </span>
        </nav>
      </div>

      {/* Contact Section */}
      <section className="cnt-card-section container-fluid py-4 py-lg-5 center">

        <div className="cnt-card-container container-xxl mx-auto row g-4 align-items-stretch">

          {/* Left Contact Card */}
          <div className="cnt-card-fix-container col-12 col-lg-6 position-relative d-flex" data-aos="fade-right">

            <img
              className="cnt-card-img img-fluid object-fit-cover w-100 h-100 rounded-4"
              src="/assets/img/bg-15.png"
              alt="Contact banner image"
            />

            <div className="cnt-card-overlay position-absolute top-0 start-0 w-100 h-100 rounded-4"></div>

            <div className="cnt-card-text-data position-absolute text-white d-flex h-100 w-100 flex-column justify-content-center p-4 p-md-5 gap-3 rounded-4 z-2">

              <h2 className="cnt-card-fix-heading m-0 fw-bold">
                How can we help <br /> you today?
              </h2>

              <p className="cnt-card-fix-para m-0">
                Our dedicated customer support team is just a message or call away.
              </p>

              <div className="cnt-card-fix-link-container d-flex flex-column gap-3 mt-2">

                {/* Email */}
                <a
                  href="mailto:ctarun7248@gmail.com"
                  className="cnt-card-fix-link text-decoration-none d-flex gap-3 align-items-start text-white"
                >
                  <img
                    className="cnt-card-fix-link-img flex-shrink-0 mt-1"
                    height="20"
                    width="20"
                    src="/assets/img/mail white.png"
                    alt="Email icon"
                  />

                  <div className="cnt-card-fix-link-text-container d-flex flex-column">
                    <span className="cnt-card-fix-link-text-span opacity-75">
                      Email:
                    </span>

                    <p className="cnt-card-fix-link-text-para m-0 fw-medium">
                      ctarun7248@gmail.com
                    </p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+917248543902"
                  className="cnt-card-fix-link text-decoration-none d-flex gap-3 align-items-start text-white"
                >
                  <img
                    className="cnt-card-fix-link-img flex-shrink-0 mt-1"
                    height="20"
                    width="20"
                    src="/assets/img/phone-white.png"
                    alt="Phone icon"
                  />

                  <div className="cnt-card-fix-link-text-container d-flex flex-column">
                    <span className="cnt-card-fix-link-text-span opacity-75">
                      Phone:
                    </span>

                    <p className="cnt-card-fix-link-text-para m-0 fw-medium">
                      +91 72485 43902
                    </p>
                  </div>
                </a>

                {/* Location */}
                <a
                  href="https://www.google.com/maps/place/I.T.S+College+Mohan+Nagar+Ghaziabad/@28.6773408,77.3863017,17z/"
                  target="_blank"
                  rel="noreferrer"
                  className="cnt-card-fix-link text-decoration-none d-flex gap-3 align-items-start text-white"
                >
                  <img
                    className="cnt-card-fix-link-img flex-shrink-0 mt-1"
                    height="20"
                    width="20"
                    src="/assets/img/map-pin white.png"
                    alt="Location icon"
                  />

                  <div className="cnt-card-fix-link-text-container d-flex flex-column">
                    <span className="cnt-card-fix-link-text-span opacity-75">
                      Location:
                    </span>

                    <p className="cnt-card-fix-link-text-para m-0 fw-medium">
                      ITS Mohan Nagar, Ghaziabad
                    </p>
                  </div>
                </a>

              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <form
            className="cnt-card-text-container col-12 col-lg-6 gap-3 d-flex flex-column justify-content-center p-2 p-md-3"
            onSubmit={handleSubmit}
            noValidate
            data-aos="fade-left"
          >

            {/* First Name and Last Name */}
            <div className="cnt-card-text-name-container row g-3">

              <div className="cnt-card-text-data-container col-12 col-md-6 d-flex gap-1 flex-column justify-content-center">

                <label className="cnt-card-taxt-label fw-semibold" htmlFor="first-name-input">
                  First Name
                </label>

                <input
                  id="first-name-input"
                  name="firstName"
                  placeholder="Enter your first name..."
                  className={`cnt-card-taxt-input c_name form-control mw-100 ${errors.firstName ? "is-invalid" : ""}`}
                  type="text"
                  value={formData.firstName}
                  onChange={handleChange}
                />

                <span className="nameError text-danger">
                  {errors.firstName}
                </span>
              </div>

              <div className="cnt-card-text-data-container col-12 col-md-6 d-flex gap-1 flex-column justify-content-center">

                <label className="cnt-card-taxt-label fw-semibold" htmlFor="last-name-input">
                  Last Name
                </label>

                <input
                  id="last-name-input"
                  name="lastName"
                  placeholder="Enter your last name..."
                  className={`cnt-card-taxt-input c_Lname form-control mw-100 ${errors.lastName ? "is-invalid" : ""}`}
                  type="text"
                  value={formData.lastName}
                  onChange={handleChange}
                />

                <span className="nError text-danger">
                  {errors.lastName}
                </span>
              </div>
            </div>

            {/* Email */}
            <div className="cnt-card-text-data-container d-flex gap-1 flex-column justify-content-center">

              <label className="cnt-card-taxt-label fw-semibold" htmlFor="email-input">
                Email
              </label>

              <input
                id="email-input"
                name="email"
                placeholder="Enter your email address..."
                className={`cnt-card-taxt-input c_email form-control mw-100 ${errors.email ? "is-invalid" : ""}`}
                type="email"
                value={formData.email}
                onChange={handleChange}
              />

              <span className="emailError text-danger">
                {errors.email}
              </span>
            </div>

            {/* Phone */}
            <div className="cnt-card-text-data-container d-flex gap-1 flex-column justify-content-center">

              <label className="cnt-card-taxt-label fw-semibold" htmlFor="phone-input">
                Phone No.
              </label>

              <input
                id="phone-input"
                name="phone"
                placeholder="Enter your contact number..."
                className={`cnt-card-taxt-input c_phone form-control mw-100 ${errors.phone ? "is-invalid" : ""}`}
                type="tel"
                maxLength="10"
                value={formData.phone}
                onChange={handleChange}
              />

              <span className="phoneError text-danger">
                {errors.phone}
              </span>
            </div>

            {/* Message */}
            <div className="cnt-card-text-data-container d-flex gap-1 flex-column justify-content-center">

              <label className="cnt-card-taxt-label fw-semibold" htmlFor="message-input">
                Message
              </label>

              <textarea
                placeholder="Enter your thoughts or inquiry..."
                id="message-input"
                name="message"
                className={`cnt-card-taxt-input c_msg form-control mw-100 ${errors.message ? "is-invalid" : ""}`}
                rows="3"
                value={formData.message}
                onChange={handleChange}
              />

              <span className="msgError text-danger">
                {errors.message}
              </span>
            </div>

            {/* Submit Button */}
            <div className="cnt-card-button-container d-flex justify-content-center flex-column gap-2 mt-2">

              <button
                type="submit"
                className="cnt-card-text-data-button c_button btn-second py-2 px-4 fw-semibold border-0 rounded-3"
              >
                Send Message
              </button>

              <span className="c_show-error text-center text-success">
                {successMessage}
              </span>
            </div>

          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;
