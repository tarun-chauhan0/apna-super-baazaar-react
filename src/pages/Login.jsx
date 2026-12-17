
import { useState } from "react";
import { Link } from "react-router-dom";
import "../assets/css/login.css";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [rememberMe, setRememberMe] = useState(false);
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
    }));

    setSuccessMessage("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter valid email";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Please enter your password.";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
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

    setSuccessMessage("Login successfully!");
  };

  return (
    <div className="body container-fluid p-0 overflow-hidden">

      {/* Login Banner */}
      <section className="cnt-banner-section container-fluid p-0 position-relative d-flex justify-content-center align-items-center overflow-hidden">

        <img
          className="log-banner-img img-fluid object-fit-cover w-100"
          src="/assets/img/bg-6.png"
          alt="Login banner background"
        />

        <div className="overlay-cnt position-absolute top-0 start-0 w-100 h-100"></div>

        <div className="cnt-banner-container position-absolute text-white text-center d-flex flex-column justify-content-center align-items-center px-3">

          <h1 className="cnt-banner-heading m-0 fw-bold text-shadow" data-aos="fade-down">
            Login / Sign In
          </h1>

          <p className="cnt-banner-para m-0 mt-2 text-shadow" data-aos="fade-up">
            Access your account to manage orders, track shipments, and view saved items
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
            Login
          </span>

        </nav>
      </div>

      {/* Login Section */}
      <section className="log-card-section container-fluid py-4 py-lg-5 d-flex justify-content-center align-items-center">

        <div className="log-card-container container-xxl mx-auto row g-4 align-items-stretch">

          {/* Left Image Section */}
          <div className="log-card-text-container col-12 col-lg-6 d-flex justify-content-center align-items-center position-relative" data-aos="fade-right">

            <div className="log-card-img-wrapper position-relative w-100 h-100 rounded-4 overflow-hidden d-flex align-items-center">

              <img
                className="log-card-img img-fluid object-fit-cover w-100 h-100 rounded-4"
                src="/assets/img/bg-14.png"
                alt="Login page background graphic"
              />

              <div className="log-card-overlay position-absolute top-0 start-0 w-100 h-100 rounded-4"></div>

              <div className="log-card-text-overlay-content position-absolute text-white p-4 p-md-5 z-2 d-flex flex-column gap-2">

                <h1 className="log-card-text-heading m-0 fw-bold">
                  Welcome Back!
                </h1>

                <p className="log-card-text-para m-0">
                  Please enter your details to log in to your account.
                </p>

              </div>
            </div>
          </div>

          {/* Right Login Form */}
          <form
            className="log-card-link-container col-12 col-lg-6 d-flex flex-column gap-3 p-3 p-md-4 justify-content-center"
            onSubmit={handleSubmit}
            noValidate
            data-aos="fade-left"
          >

            {/* Email and Password */}
            <div className="log-card-link-input-container d-flex flex-column gap-3">

              {/* Email */}
              <div className="log-card-link-input-data-container d-flex flex-column gap-1">

                <label className="log-card-link-input-data-label fw-semibold" htmlFor="login-email">
                  Email
                </label>

                <input
                  id="login-email"
                  name="email"
                  placeholder="Enter your email address..."
                  className={`log-card-link-input-data-input e_mail form-control mw-100 ${errors.email ? "is-invalid" : ""}`}
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                />

                <span className="emailerror text-danger">
                  {errors.email}
                </span>

              </div>

              {/* Password */}
              <div className="log-card-link-input-data-container d-flex flex-column gap-1">

                <label className="log-card-link-input-data-label fw-semibold" htmlFor="login-password">
                  Password
                </label>

                <input
                  id="login-password"
                  name="password"
                  placeholder="Enter your password..."
                  className={`log-card-link-input-data-input p_assword form-control mw-100 ${errors.password ? "is-invalid" : ""}`}
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                />

                <span className="passerror text-danger">
                  {errors.password}
                </span>

              </div>
            </div>

            {/* Remember Me and Forgot Password */}
            <div className="remember-forgot-container d-flex justify-content-between align-items-center mt-1">

              <div className="remember-me-container d-flex align-items-center gap-2">

                <input
                  type="checkbox"
                  id="remember-me"
                  className="remember-input form-check-input mt-0"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />

                <label htmlFor="remember-me" className="remember-label small text-secondary cursor-pointer">
                  Remember me
                </label>

              </div>

              <div className="forgot-container">
                <Link className="forgot-pass-link small text-decoration-none fw-medium" to="/forgot-password">
                  Forgot password?
                </Link>
              </div>

            </div>

            {/* Login Button */}
            <div className="login-button-container d-flex flex-column gap-1 mt-2">

              <button
                type="submit"
                className="login-button btn-second d-flex justify-content-center align-items-center fw-semibold border-0 py-2 rounded-3"
              >
                Login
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

            {/* Social Login */}
            <div className="social-login-container d-flex flex-column flex-sm-row gap-2 justify-content-center align-items-center">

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

            {/* Sign Up Link */}
            <div className="singin-text-container d-flex justify-content-center align-items-center gap-2 mt-2">

              <span className="signin-text-span small text-secondary">
                Don't have an account?
              </span>

              <Link to="/signup" className="signin-text-link small fw-semibold text-decoration-none">
                Sign up
              </Link>

            </div>

          </form>
        </div>
      </section>
    </div>
  );
}

export default Login;
