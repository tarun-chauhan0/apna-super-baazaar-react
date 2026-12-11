import "../assets/css/Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer-full d-flex flex-column">

      {/* Footer Main */}
      <section className="footer-section-parent container-fluid py-5">
        <div className="footer-section container-xxl">
          <div className="row g-4">

            {/* About */}
            <div className="footer-apna-super-baazaar-container col-12 col-md-6 col-lg-3 d-flex flex-column gap-3">

              <div className="footer-apna-super-baazaar-main-heading-container d-flex gap-2 align-items-center">
                <div className="footer-apna-super-baazaar-main-heading-img-container center">
                  <img
                    className="footer-apna-super-baazaar-main-heading-img-logo rounded-circle p-2"
                    src="/assets/img/leaf-white.png"
                    alt="Logo"
                    width="40"
                    height="40"
                  />
                </div>

                <h2 className="footer-apna-super-baazaar-main-heading fw-bold m-0">
                  Apna Super Baazaar
                </h2>
              </div>

              <p className="footer-apna-super-baazaar-main-heading-para m-0">
                Your friendly neighbourhood supermarket — now online.
                Fresh groceries, honest prices and a warm smile delivered every day.
              </p>

              {/* Social Icons */}
              <div className="footer-apna-super-baazaar-main-heading-imgs-container d-flex gap-2">
                <a className="footer-apna-super-baazaar-main-heading-img-main-container center" href="#" aria-label="Facebook">
                  <img src="/assets/img/icon-park-outline--facebook.png" alt="Facebook" width="25" height="25" />
                </a>

                <a className="footer-apna-super-baazaar-main-heading-img-main-container center" href="https://www.instagram.com/_tarun.chauhan_/" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <img src="/assets/img/icons-instagram.png" alt="Instagram" width="25" height="25" />
                </a>

                <a className="footer-apna-super-baazaar-main-heading-img-main-container center" href="#" aria-label="Twitter">
                  <img src="/assets/img/icons-twitter.png" alt="Twitter" width="25" height="25" />
                </a>

                <a className="footer-apna-super-baazaar-main-heading-img-main-container center" href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube">
                  <img src="/assets/img/mynaui--youtube.png" alt="YouTube" width="25" height="25" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-quick-links-container col-12 col-md-6 col-lg-3 d-flex flex-column gap-3">
              <h3 className="footer-quick-links-item-heading fw-semibold m-0">
                QUICK LINKS
              </h3>

              <div className="footer-quick-links-data-container d-flex flex-column gap-2">
                <Link className="footer-quick-links-data-item text-decoration-none" to="/">Home</Link>
                <Link className="footer-quick-links-data-item text-decoration-none" to="/about">About Us</Link>
                <Link className="footer-quick-links-data-item text-decoration-none" to="/shop">Shop</Link>
                <Link className="footer-quick-links-data-item text-decoration-none" to="/contact">Contact Us</Link>
                <Link className="footer-quick-links-data-item text-decoration-none" to="/faq">FAQ</Link>
              </div>
            </div>

            {/* Categories */}
            <div className="footer-categories-links-container col-12 col-md-6 col-lg-3 d-flex flex-column gap-3">
              <h3 className="footer-categories-links-item-heading fw-semibold m-0">
                CATEGORIES
              </h3>

              <div className="footer-categories-links-data-container d-flex flex-column gap-2">
                <Link className="footer-categories-links-data-item text-decoration-none" to="/shop">Daily Staples</Link>
                <Link className="footer-categories-links-data-item text-decoration-none" to="/shop">Snacks &amp; Munchies</Link>
                <Link className="footer-categories-links-data-item text-decoration-none" to="/shop">Beverages</Link>
                <Link className="footer-categories-links-data-item text-decoration-none" to="/shop">Veggies &amp; Fruits</Link>
                <Link className="footer-categories-links-data-item text-decoration-none" to="/shop">Beauty &amp; Hygiene</Link>
              </div>
            </div>

            {/* Contact */}
            <div className="footer-contact-container col-12 col-md-6 col-lg-3 d-flex flex-column gap-3">
              <h3 className="footer-contact-item-heading fw-semibold m-0">
                CONTACT
              </h3>

              <a
                href="https://www.google.com/maps/place/I.T.S+College+Mohan+Nagar+Ghaziabad/"
                target="_blank"
                rel="noreferrer"
                className="footer-contact-data-container d-flex gap-2 align-items-start text-decoration-none"
              >
                <img className="footer-contact-data-img flex-shrink-0" src="/assets/img/map-pin green.png" alt="Location" width="25" height="25" />
                <p className="footer-contact-data-para m-0">
                  ITS Engineering College,<br />
                  Ghaziabad, UP — 201007
                </p>
              </a>

              <a href="tel:+917248543902" className="footer-contact-data-container d-flex gap-2 align-items-center text-decoration-none">
                <img className="footer-contact-data-img flex-shrink-0" src="/assets/img/phone green.png" alt="Phone" width="25" height="25" />
                <p className="footer-contact-data-para m-0">+91 7248543902</p>
              </a>

              <a href="mailto:ctarun7248@gmail.com" className="footer-contact-data-container d-flex gap-2 align-items-center text-decoration-none">
                <img className="footer-contact-data-img flex-shrink-0" src="/assets/img/mail green.png" alt="Email" width="25" height="25" />
                <p className="footer-contact-data-para m-0">ctarun7248@gmail.com</p>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Copyright */}
      <section className="copyright-section-parent container-fluid bg-black">
        <div className="copyright-section container-xxl d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 py-2">

          <div className="copyright-text-container">
            <span className="copyright-text">
              © 2026 Apna Super Baazaar. All rights reserved.
            </span>
          </div>

          <div className="copyright-link-container d-flex flex-wrap justify-content-center gap-3">
            <Link className="copyright-link text-decoration-none" to="/privacy">Privacy</Link>
            <Link className="copyright-link text-decoration-none" to="/terms">Terms</Link>
            <Link className="copyright-link text-decoration-none" to="/refund-policy">Refund Policy</Link>
          </div>

        </div>
      </section>

      {/* Go To Top */}
      <button
        type="button"
        className="fix-button-container center position-fixed bottom-0 end-0 border-0 bg-transparent"
        aria-label="Go to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <img
          className="fix-button p-2 rounded-circle"
          src="/assets/img/arrow-up.png"
          alt="Go up"
          height="50"
          width="50"
        />
      </button>

    </footer>
  );
}

export default Footer;
