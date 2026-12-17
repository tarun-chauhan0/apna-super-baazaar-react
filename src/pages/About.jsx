import { useEffect, useRef } from "react";
import "../assets/css/about.css";

function About() {
  const impactRef = useRef(null);

  // Counter animation
  useEffect(() => {
    const section = impactRef.current;

    if (!section) return;

    const counters = section.querySelectorAll(".counter");
    const animationFrames = [];

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = Number(counter.dataset.target);
          let count = 0;

          const updateCounter = () => {
            const increment = target / 100;

            if (count < target) {
              count += increment;

              if (count > target) {
                count = target;
              }

              counter.textContent = Math.floor(count);

              const frame = requestAnimationFrame(updateCounter);
              animationFrames.push(frame);
            } else {
              counter.textContent = target;
            }
          };

          updateCounter();
          observer.unobserve(counter);
        }
      });
    });

    counters.forEach((counter) => observer.observe(counter));

    return () => {
      observer.disconnect();
      animationFrames.forEach((frame) => cancelAnimationFrame(frame));
    };
  }, []);

  const image = (name) => `/assets/img/${name}`;

  const heroCards = [
    {
      img: "leaf-white.png",
      title: "Fresh Groceries",
      text: "Handpicked fresh fruits and vegetables every day.",
    },
    {
      img: "hand-coins-white.png",
      title: "Honest Prices",
      text: "Honest prices with exciting offers throughout the year.",
    },
    {
      img: "package-check-white.png",
      title: "Safe Delivered",
      text: "Every order goes through strict quality checks.",
    },
  ];

  const storyCards = [
    {
      img: "wifi-pen.png",
      title: "Carefully",
      text: "Selected Products",
    },
    {
      img: "flower.png",
      title: "Freshness",
      text: "You Can Trust",
    },
    {
      img: "heart-handshake.png",
      title: "Always",
      text: "Here For You",
    },
  ];

  const chooseCards = [
    {
      img: "sprout.png",
      title: "Fresh Products",
      text: "Handpicked fresh fruits and vegetables every day.",
    },
    {
      img: "zap.png",
      title: "Fast Delivery",
      text: "Quick and reliable delivery to your doorstep.",
    },
    {
      img: "tag.png",
      title: "Affordable Price",
      text: "Best price with regular offers for everyone.",
    },
    {
      img: "baggage-claim.png",
      title: "Daily Essentials",
      text: "Everything your family needs every single day.",
    },
    {
      img: "hand-heart.png",
      title: "Customer First",
      text: "We are here to help you with a genuine smile.",
    },
  ];

  const impactCards = [
    {
      img: "user-plus.png",
      target: 10000,
      suffix: "+",
      title: "Happy Customers",
    },
    {
      img: "store.png",
      target: 500,
      suffix: "+",
      title: "Products Available",
    },
    {
      img: "badge-check.png",
      target: 100,
      suffix: "%",
      title: "Quality Checked",
    },
    {
      img: "gauge.png",
      target: 30,
      suffix: "Mins",
      title: "Express Delivery",
    },
  ];

  return (
    <div className="body container-fluid overflow-hidden p-0">

      {/* HERO SECTION */}
      <section className="a-hero-section container-fluid p-0 position-relative d-flex align-items-center">

        <img
          className="a-hero-bg-img position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
          src={image("bg-1.png")}
          alt="Fresh groceries background"
        />

        <div className="a-hero-overlay position-absolute top-0 start-0 w-100 h-100"></div>

        <div className="a-hero-container container-xxl position-relative z-2 py-5 px-3 px-lg-4">

          <div className="a-hero-text-container d-flex flex-column gap-3 gap-lg-4 max-w-lg mw-100">

            <h1
              className="a-hero-heading fw-bolder text-white m-0"
              data-aos="fade-right"
              data-aos-delay="300"
            >
              <span className="a-hero-heading-two">
                Freshness Delivered,
              </span>
              <br />
              Growing with every family
            </h1>

            <p
              className="a-hero-para text-white m-0"
              data-aos="fade-right"
              data-aos-delay="500"
            >
              <strong className="a-hero-para-brand">
                APNA SUPER BAAZAAR
              </strong>{" "}
              simplifies your grocery experience. We bring together fresh fruits,
              <br />
              daily essentials, and household products carefully selected for
              your home.
            </p>

            <div
              className="a-hero-card-container row g-3 pt-3 pt-lg-4"
              data-aos="fade-up"
              data-aos-delay="700"
            >
              {heroCards.map((item, index) => (
                <div className="col-12 col-md-4" key={index}>
                  <div className="a-hero-card d-flex p-3 p-lg-4 bg-white rounded-4 gap-2 flex-column h-100 shadow-sm">

                    <img
                      className="a-hero-card-img rounded-circle p-2 flex-shrink-0"
                      height="42"
                      width="42"
                      src={image(item.img)}
                      alt={item.title}
                    />

                    <span className="a-hero-card-span fw-bold mt-1">
                      {item.title}
                    </span>

                    <p className="a-hero-card-para m-0">
                      {item.text}
                    </p>

                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="home-breadcrumb container-xxl p-2 p-lg-3">
        <nav className="breadcrumb-container" id="breadcrumb">
          <a href="/" className="fw-semibold">
            Home
          </a>
          <span className="fw-semibold">/</span>
          <span id="breadcrumb-current" className="fw-semibold">
            About Us
          </span>
        </nav>
      </div>

      {/* OUR STORY */}
      <section className="story-section container-fluid py-4 py-lg-5">
        <div className="story-section-container container-xxl mx-auto px-3 px-lg-0">

          <div className="row g-4 g-lg-5 align-items-center">

            <div className="col-12 col-lg-6 order-2 order-lg-1">
              <div
                className="story-img-container position-relative overflow-hidden rounded-4 shadow-sm"
                data-aos="fade-right"
              >
                <img
                  className="story-img img-fluid w-100 object-fit-cover"
                  src={image("store-img.jpg")}
                  alt="Apna Super Baazaar Store View"
                />
              </div>
            </div>

            <div className="col-12 col-lg-6 order-1 order-lg-2">
              <div
                className="story-text-container d-flex flex-column align-items-start gap-3"
                data-aos="fade-left"
              >

                <span className="story-text-span rounded-pill px-3 py-1 fw-semibold">
                  OUR STORY
                </span>

                <h2 className="story-text-heading fw-bolder m-0">
                  Bringing Quality &amp; Trust to{" "}
                  <br className="d-none d-sm-block" />
                  Every Home
                </h2>

                <p className="story-text-para m-0">
                  Apna Super Baazaar was founded on a simple idea — to bring
                  the warmth of a neighbourhood store to the convenience of
                  online shopping. We handpick every product, ensure top
                  quality, and deliver with care so your family always gets
                  the best.
                </p>

                <div className="story-text-card-container row g-3 w-100 pt-2">

                  {storyCards.map((item, index) => (
                    <div className="col-12 col-sm-4" key={index}>
                      <div className="story-text-card p-2 rounded-3 d-flex align-items-center gap-2 h-100">

                        <div className="story-icon-wrapper rounded-circle d-flex align-items-center justify-content-center flex-shrink-0">
                          <img
                            className="story-text-card-img"
                            height="20"
                            width="20"
                            src={image(item.img)}
                            alt={item.title}
                          />
                        </div>

                        <div className="story-text-card-text-container">
                          <span className="story-text-card-text-span d-block fw-bold">
                            {item.title}
                          </span>
                          <p className="story-text-card-text-para m-0">
                            {item.text}
                          </p>
                        </div>

                      </div>
                    </div>
                  ))}

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="choose-section-parent container-fluid py-4 py-lg-5">
        <div
          className="choose-section container-xxl d-flex flex-column gap-4 py-2 px-3 px-lg-0 mx-auto"
          data-aos="fade-up"
        >

          <div className="choose-header-container d-flex flex-column align-items-center text-center gap-2">

            <span className="choose-text-span rounded-4 fw-semibold">
              WHY CHOOSE US
            </span>

            <h2 className="choose-heading fw-bolder m-0">
              Why Shop With Apna Super Baazaar?
            </h2>

            <p className="choose-subheading m-0">
              We bring quality, freshness, and unbeatable value right to your
              doorstep.
            </p>

          </div>

          <div className="row g-3 row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-5 justify-content-center">

            {chooseCards.map((item, index) => (
              <div className="col" key={index}>
                <div className="choose-card p-3 p-lg-4 rounded-4 bg-white shadow-sm d-flex flex-column align-items-center text-center gap-2 h-100">

                  <div className="choose-icon-wrapper rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 mb-1">
                    <img
                      className="choose-card-img"
                      height="22"
                      width="22"
                      src={image(item.img)}
                      alt={item.title}
                    />
                  </div>

                  <h3 className="choose-card-heading fw-bold m-0">
                    {item.title}
                  </h3>

                  <p className="choose-card-para m-0">
                    {item.text}
                  </p>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* OUR MISSION */}
      <section className="mission-section-parent container-fluid py-4 py-lg-5">
        <div className="mission-section container-xxl mx-auto px-3 px-lg-0">

          <div className="row g-4 g-lg-5 align-items-center">

            <div className="col-12 col-lg-6">
              <div
                className="mission-text-container d-flex flex-column align-items-start gap-3"
                data-aos="fade-right"
              >

                <span className="mission-text-span rounded-pill px-3 py-1 fw-semibold">
                  OUR MISSION
                </span>

                <h2 className="mission-heading fw-bolder m-0">
                  Making Grocery Shopping Simple &amp; Affordable
                </h2>

                <p className="mission-para m-0">
                  Our mission is to make grocery shopping simple, affordable,
                  and convenient for every family. We provide fresh,
                  high-quality products at competitive prices, focusing on
                  exceptional customer service and reliable delivery to create
                  a seamless shopping experience every single day.
                </p>

              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div
                className="mission-img-wrapper position-relative overflow-hidden rounded-4 shadow-sm"
                data-aos="fade-left"
              >
                {/* Replace this filename with your actual mission image */}
                <img
                  className="mission-img img-fluid rounded-4"
                  src={image("mission.png")}
                  width="1200"
                  height="675"
                  alt="Our Mission"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* OUR VISION */}
      <section className="vision-section-parent container-fluid py-4 py-lg-5">
        <div className="vision-section container-xxl mx-auto px-3 px-lg-0">

          <div className="row g-4 g-lg-5 align-items-center">

            <div className="col-12 col-lg-6">
              <div
                className="vision-img-wrapper position-relative overflow-hidden rounded-4 shadow-sm"
                data-aos="fade-right"
              >
                {/* Replace this filename with your actual vision image */}
                <img
                  className="vission-img img-fluid rounded-4"
                  src={image("vission.png")}
                  alt="Our Vision"
                />
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div
                className="vision-text-container d-flex flex-column align-items-start gap-3"
                data-aos="fade-left"
              >

                <span className="vision-text-span rounded-pill px-3 py-1 fw-semibold">
                  OUR VISION
                </span>

                <h2 className="vision-heading fw-bolder m-0">
                  Where Uncompromised Quality Meets Convenience
                </h2>

                <p className="vision-para m-0">
                  To be the preferred grocery destination where quality
                  seamlessly meets convenience. We empower every household
                  with farm-fresh produce, fair prices, and dependable service,
                  creating a trusted shopping experience that customers value
                  and return to every day.
                </p>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* OUR IMPACT */}
      <section
        className="impact-section-parent container-fluid py-4 py-lg-5"
        ref={impactRef}
      >
        <div
          className="impact-section container-xxl mx-auto px-3 px-lg-0"
          data-aos="fade-up"
        >

          <div className="impact-header-container d-flex flex-column align-items-center text-center gap-2 mb-4">

            <span className="impact-text-span rounded-pill px-3 py-1 fw-semibold">
              OUR IMPACT
            </span>

            <h2 className="impact-heading fw-bolder m-0">
              Growing Together with Every Household
            </h2>

            <p className="impact-subheading m-0">
              Real numbers that reflect our commitment to freshness, quality,
              and service.
            </p>

          </div>

          <div className="row g-3 g-lg-4 row-cols-2 row-cols-md-4 justify-content-center">

            {impactCards.map((item, index) => (
              <div className="col" key={index}>
                <div className="impact-card p-3 p-lg-4 rounded-4 bg-white shadow-sm d-flex flex-column align-items-center text-center gap-2 h-100">

                  <div className="impact-icon-wrapper rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 mb-1">
                    <img
                      className="impact-card-img"
                      height="22"
                      width="22"
                      src={image(item.img)}
                      alt={item.title}
                    />
                  </div>

                  <div className="impact-card-span fw-bolder">
                    <span className="counter" data-target={item.target}>
                      0
                    </span>
                    {item.suffix}
                  </div>

                  <p className="impact-card-para m-0">
                    {item.title}
                  </p>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* START SHOPPING */}
      <section className="shopping-section container-fluid mb-5 px-3 px-lg-0">
        <div
          className="shopping-container container-xxl rounded-4 p-4 p-lg-5 shadow-lg mx-auto"
          data-aos="fade-up"
        >

          <div className="row g-4 align-items-center">

            <div className="col-12 col-lg-8 text-center text-lg-start">
              <div className="shopping-text-container text-white d-flex flex-column gap-2">

                <h2 className="shopping-heading fw-bolder m-0">
                  Ready to Fill Your Cart?
                </h2>

                <p className="shopping-para m-0 opacity-90">
                  Experience the difference of premium quality groceries
                  delivered with care right to your doorstep.
                </p>

              </div>
            </div>

            <div className="col-12 col-lg-4 d-flex justify-content-center justify-content-lg-end">
              <a
                href="/shop"
                className="shopping-button btn-second d-inline-flex align-items-center justify-content-center gap-2 px-4 py-3 fw-bold rounded-pill shadow-sm"
              >
                Start Shopping -&gt;
              </a>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

export default About;
