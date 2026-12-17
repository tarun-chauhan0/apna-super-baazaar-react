
import { useState } from "react";
import { Link } from "react-router-dom";
import "../assets/css/signup.css";

function Signup() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      ...(name === "password" ? { confirmPassword: "" } : {}),
    }));

    setSuccessMessage("");
  };

  const validateForm = () => {
    const newErrors = {};

    // First Name
    if (!formData.firstName.trim()) {
      newErrors.firstName = "Please enter your first name";
    }

    // Last Name
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Please enter your last name";
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter valid email";
    }

    // Password
    if (!formData.password.trim()) {
      newErrors.password = "Please enter your password.";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    // Confirm Password
    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Please re-enter your password.";
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match.";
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

    setSuccessMessage("Sign up successfully!");

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    setErrors({});
  };

  return (
    <div className="body container-fluid p-0 overflow-hidden">

      {/* Hero Banner */}
      <section className="signup-hero-section container-fluid p-0 position-relative d-flex justify-content-center align-items-center overflow-hidden">

        <img
          className="signup-hero-img img-fluid object-fit-cover w-100 position-absolute top-0 start-0 h-100"
          src="/assets/img/bg-6.png"
          alt="Sign up page background banner"
        />

        <div className="signup-hero-overlay position-absolute top-0 start-0 w-100 h-100"></div>

        <div className="signup-hero-content container position-relative z-2 text-white d-flex flex-column justify-content-center align-items-center text-center px-3">

          <h1 className="signup-hero-heading m-0 fw-bold" data-aos="fade-down">
            Create Your Account
          </h1>

          <p className="signup-hero-para m-0 mt-2" data-aos="fade-up">
            Join us today to manage your orders, track shipments, and save items.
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
            Sign Up
          </span>

        </nav>
      </div>

      {/* Signup Section */}
      <section className="log-card-section py-4 py-lg-5 container-fluid d-flex justify-content-center align-items-center">

        <div className="log-card-container container-xxl mx-auto row g-4 align-items-stretch">

          {/* Left Image Section */}
          <div className="log-card-text-container col-12 col-lg-6 d-flex justify-content-center align-items-center position-relative" data-aos="fade-right">

            <div className="sig-card-wrapper position-relative w-100 h-100 rounded-4 overflow-hidden d-flex align-items-center">

              <img
                className="sig-card-text-bg-img img-fluid object-fit-cover w-100 h-100 rounded-4"
                src="/assets/img/bg-11.png"
                alt="Sign up background banner"
              />

              <div className="log-card-overlay position-absolute top-0 start-0 w-100 h-100 rounded-4"></div>

              <div className="log-card-text-overlay-text position-absolute text-white p-4 p-md-5 z-2 d-flex flex-column gap-2">

                <h1 className="log-card-text-heading m-0 fw-bold">
                  Welcome!
                </h1>

                <p className="log-card-text-para m-0">
                  Create your account to manage orders and track shipments.
                </p>

              </div>
            </div>
          </div>

          {/* Right Signup Form */}
          <form
            className="log-card-link-container col-12 col-lg-6 d-flex flex-column gap-3 p-3 p-md-4 justify-content-center"
            onSubmit={handleSubmit}
            noValidate
            data-aos="fade-left"
          >

            <div className="log-card-link-input-container d-flex flex-column gap-3">

              {/* First Name and Last Name */}
              <div className="cnt-card-text-name-container row g-3">

                <div className="cnt-card-text-data-container col-12 col-sm-6 d-flex gap-1 flex-column">

                  <label className="cnt-card-taxt-label fw-semibold" htmlFor="first-name">
                    First Name
                  </label>

                  <input
                    id="first-name"
                    name="firstName"
                    placeholder="First name"
                    className={`log-card-link-input-data-input s_name form-control mw-100 ${errors.firstName ? "is-invalid" : ""}`}
                    type="text"
                    value={formData.firstName}
                    onChange={handleChange}
                  />

                  <span className="Fnameerror text-danger">
                    {errors.firstName}
                  </span>

                </div>

                <div className="cnt-card-text-data-container col-12 col-sm-6 d-flex gap-1 flex-column">

                  <label className="cnt-card-taxt-label fw-semibold" htmlFor="last-name">
                    Last Name
                  </label>

                  <input
                    id="last-name"
                    name="lastName"
                    placeholder="Last name"
                    className={`log-card-link-input-data-input sl_name form-control mw-100 ${errors.lastName ? "is-invalid" : ""}`}
                    type="text"
                    value={formData.lastName}
                    onChange={handleChange}
                  />

                  <span className="Lnameerror text-danger">
                    {errors.lastName}
                  </span>

                </div>
              </div>

              {/* Email */}
              <div className="log-card-link-input-data-container d-flex gap-1 flex-column">

                <label className="log-card-link-input-data-label fw-semibold" htmlFor="signup-email">
                  Email
                </label>

                <input
                  id="signup-email"
                  name="email"
                  placeholder="name@example.com"
                  className={`log-card-link-input-data-input s_email form-control mw-100 ${errors.email ? "is-invalid" : ""}`}
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                />

                <span className="emailerror text-danger">
                  {errors.email}
                </span>

              </div>

              {/* Password */}
              <div className="log-card-link-input-data-container d-flex gap-1 flex-column">

                <label className="log-card-link-input-data-label fw-semibold" htmlFor="signup-pass">
                  Password
                </label>

                <input
                  id="signup-pass"
                  name="password"
                  placeholder="Create a password"
                  className={`log-card-link-input-data-input s_password form-control mw-100 ${errors.password ? "is-invalid" : ""}`}
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                />

                <span className="passerror text-danger">
                  {errors.password}
                </span>

              </div>

              {/* Confirm Password */}
              <div className="log-card-link-input-data-container d-flex gap-1 flex-column">

                <label className="log-card-link-input-data-label fw-semibold" htmlFor="signup-repass">
                  Confirm Password
                </label>

                <input
                  id="signup-repass"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  className={`log-card-link-input-data-input res_password form-control mw-100 ${errors.confirmPassword ? "is-invalid" : ""}`}
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />

                <span className="Repasserror text-danger">
                  {errors.confirmPassword}
                </span>

              </div>

            </div>

            {/* Submit Button */}
            <div className="login-button-container d-flex flex-column mt-2 gap-1">

              <button
                type="submit"
                className="signup-button btn-second d-flex w-100 justify-content-center align-items-center fw-semibold border-0 py-2 rounded-3"
              >
                Sign up
              </button>

              <p className="show-error text-center m-0 mt-1 text-success">
                {successMessage}
              </p>

            </div>

            {/* OR Divider */}
            <div className="division-or-container d-flex justify-content-center align-items-center my-1 gap-3">

              <span className="line flex-grow-1"></span>

              <span className="division-or text-muted extra-small uppercase">
                OR
              </span>

              <span className="line flex-grow-1"></span>

            </div>

            {/* Social Signup */}
            <div className="sing-with-google-container d-flex flex-column flex-sm-row gap-2 justify-content-center align-items-center">

              <a
                className="sing-with-google-link btn-first d-flex gap-2 align-items-center justify-content-center w-100 py-2 px-3 border rounded-3 text-decoration-none"
                href="#"
                onClick={(e) => e.preventDefault()}
              >

                <img
                  className="sing-with-google-link-img"
                  height="20"
                  width="20"
                  src="/assets/img/icons8-google-96.png"
                  alt="Google logo"
                />

                <span className="sign-with-google-span small fw-medium">
                  Google
                </span>

              </a>

              <a
                className="sing-with-google-link btn-second d-flex gap-2 align-items-center justify-content-center w-100 py-2 px-3 border rounded-3 text-decoration-none"
                href="#"
                onClick={(e) => e.preventDefault()}
              >

                <img
                  className="sing-with-google-link-img"
                  height="20"
                  width="20"
                  src="/assets/img/icons8-apple-100.png"
                  alt="Apple logo"
                />

                <span className="sign-with-google-span small fw-medium">
                  Apple
                </span>

              </a>

            </div>

            {/* Login Link */}
            <div className="singin-text-container d-flex gap-2 justify-content-center align-items-center mt-2">

              <span className="signin-text-span small text-secondary">
                Already have an account?
              </span>

              <Link
                to="/login"
                className="signin-text-link small fw-semibold text-decoration-none"
              >
                Sign in
              </Link>

            </div>

          </form>
        </div>
      </section>
    </div>
  );
}

export default Signup;
