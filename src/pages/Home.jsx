import "../assets/css/Home.css";
import { useEffect, useState } from "react";

function Home() {
  const [email, setEmail] = useState("");
  const [categoryImages, setCategoryImages] = useState([]);

  useEffect(() => {
  fetch("https://dummyjson.com/products/category/groceries?limit=8")
    .then((response) => response.json())
    .then((data) => {
      setCategoryImages(data.products);
    })
    .catch((error) => {
      console.log("API Error:", error);
    });
  }, []);
  const benefits = [
    {
      img: "leaf-white.png",
      title: "Fresh Products",
      text: "Handpicked produce sourced daily for guaranteed freshness.",
    },
    {
      img: "badge-indian-rupee-white.png",
      title: "Best Price Guarantee",
      text: "Honest prices on every staple — no hidden charges.",
    },
    {
      img: "truck-white.png",
      title: "Fast Delivery",
      text: "Quick, careful delivery right to your doorstep.",
    },
    {
      img: "return-white.png",
      title: "Easy Returns",
      text: "Not satisfied? Hassle-free returns on every order.",
    },
  ];

  const categories = [
    { id: "daily", title: "Daily Staples", img: "fruits-pic.jpg" },
    { id: "snacks", title: "Snacks & Munchies", img: "sparkles.png" },
    { id: "beverages", title: "Beverages", img: "cup-soda.png" },
    { id: "cleaning", title: "Cleaning & Household", img: "spray-can.png" },
    { id: "beauty", title: "Beauty & Hygiene", img: "sparkles (1).png" },
    { id: "oils", title: "Oils & Spices", img: "flame.png" },
    { id: "fruits", title: "Dry Fruits", img: "nut.png" },
    { id: "veggies", title: "Veggies & Fruits", img: "carrot.png" },
  ];

  const reasons = [
    {
      title: "Affordable daily essentials",
      text: "Smart prices on the everyday items your family actually uses.",
    },
    {
      title: "Offline shopping, now online",
      text: "The same friendly bazaar feel — from the comfort of your phone.",
    },
    {
      title: "Friendly call & order support",
      text: "Prefer talking? Our team places orders for you over a quick call.",
    },
    {
      title: "A better life, lighter wallet",
      text: "Spend less, smile more — that's the Apna way.",
    },
  ];

  const steps = [
    {
      img: "search green.png",
      title: "Browse Products",
      text: "Explore categories and find your daily essentials in seconds.",
    },
    {
      img: "clipboard-list.png",
      title: "Add To Cart",
      text: "Pick what you need, review your cart and confirm the order.",
    },
    {
      img: "package-check.png",
      title: "Get Delivered",
      text: "Sit back — or call us to order. We deliver fresh, fast.",
    },
  ];

  const reviews = [
    {
      rating: "5.0",
      initials: "PS",
      name: "Priya Sharma",
      text: "Apna Super Baazaar makes daily shopping so simple. Prices are good and the product quality is reliable.",
    },
    {
      rating: "5.0",
      initials: "RV",
      name: "Rohit Verma",
      text: "I ordered groceries and household items together. The experience was smooth and easy.",
    },
    {
      rating: "4.8",
      initials: "NG",
      name: "Neha Gupta",
      text: "Great place for daily essentials. The categories are simple and the website is easy to use.",
    },
    {
      rating: "5.0",
      initials: "AS",
      name: "Aman Singh",
      text: "Affordable products and quick support. Feels like my local supermarket is online.",
    },
  ];

  const membershipBenefits = [
    { img: "tag green.png", text: "Save more on daily shopping" },
    { img: "truck-electric green.png", text: "Track your orders in real time" },
    { img: "map-house green.png", text: "Manage multiple addresses" },
    { img: "gift.png", text: "Exclusive members-only deals" },
  ];

  const faqs = [
    {
      question: "How can I place an order?",
      answer:
        "Browse categories, add products to your cart, and checkout. You can also call us to place an order over the phone.",
    },
    {
      question: "Do you offer call and order?",
      answer:
        "Yes! Our Call & Order service runs daily from 10 AM to 7 PM at +91 7248543902.",
    },
    {
      question: "What are the delivery timings?",
      answer:
        "We deliver every day. Most orders are delivered within 24 hours, depending on your area.",
    },
    {
      question: "Can I track my order?",
      answer:
        "Absolutely — once you sign in, your dashboard shows live order status and delivery updates.",
    },
    {
      question: "How can I contact support?",
      answer:
        "Reach us anytime at ctarun7248@gmail.com or call +91 7248543902 between 10 AM and 7 PM.",
    },
  ];

  const contactCards = [
    {
      img: "map-pin white.png",
      title: "Visit Us",
      text: <>ITS Engineering College,<br />Ghaziabad, Uttar Pradesh — 201007</>,
      link: "https://www.google.com/maps/place/I.T.S+College+Mohan+Nagar+Ghaziabad/",
    },
    {
      img: "phone-white.png",
      title: "Call Us",
      text: <>+91 7248543902<br />Daily 10 AM – 7 PM</>,
      link: "tel:+917248543902",
    },
    {
      img: "mail white.png",
      title: "Email Us",
      text: <>ctarun7248@gmail.com<br />We reply within 24 hours</>,
      link: "mailto:ctarun7248@gmail.com",
    },
  ];

  const image = (name) => `/assets/img/${name}`;

  function handleSubscribe(e) {
    e.preventDefault();

    if (!email.trim()) return;

    alert("Thank you for subscribing!");
    setEmail("");
  }

  return (
    <div className="body container-fluid overflow-hidden p-0">

      {/* HERO SECTION */}
      <section className="hero-section container-fluid center w-100 py-4 py-lg-5">
        <div className="hero-section-container row g-4 container-xxl mx-auto align-items-center">

          <div className="hero-section-about-image-text-container col-12 col-lg-6 d-flex flex-column justify-content-center gap-3 gap-lg-4">

            <span className="hero-section-span-data rounded-5 px-3 py-2 d-inline-flex gap-2 fw-semibold align-items-center" data-aos="fade-right">
              <img className="hero-section-span-img flex-shrink-0" width="20" height="20" src={image("sparkles.png")} alt="" />
              India's friendly neighbourhood supermarket — online
            </span>

            <h1 className="hero-section-heading-data" data-aos="fade-right" data-aos-delay="300">
              Fresh Groceries <br />
              <span className="hero-section-heading-data-part2">
                Delivered To Your Doorstep
              </span>
            </h1>

            <p className="hero-section-para-data fw-medium" data-aos="fade-right" data-aos-delay="600">
              Shop daily essentials, snacks, beverages, fruits, vegetables
              and household products at efficient prices handpicked for your family.
            </p>

            <div className="hero-section-button-container d-flex flex-wrap align-items-center gap-3" data-aos="fade-right" data-aos-delay="900">
              <a className="hero-section-button-startshopping-link btn-first d-inline-flex align-items-center justify-content-center px-4 rounded-3 fw-semibold text-decoration-none" href="/Shop">
                Start Shopping →
              </a>
              <a className="hero-section-button-viewoffer-link btn-second d-inline-flex align-items-center justify-content-center px-4 rounded-3 fw-semibold text-decoration-none" href="#">
                View Offers
              </a>
            </div>

            <div className="hero-section-features-container d-flex flex-wrap align-items-center gap-4 pt-2" data-aos="fade-right" data-aos-delay="1100">
              <span className="hero-section-features-link d-inline-flex align-items-center gap-2 fw-semibold">
                <img className="hero-section-features-logo flex-shrink-0" width="20" height="20" src={image("shield-check green.png")} alt="" />
                100% Quality
              </span>
              <span className="hero-section-features-link d-inline-flex align-items-center gap-2 fw-semibold">
                <img className="hero-section-features-logo flex-shrink-0" width="20" height="20" src={image("van.png")} alt="" />
                Fast Delivery
              </span>
              <span className="hero-section-features-link d-inline-flex align-items-center gap-2 fw-semibold">
                <img className="hero-section-features-logo flex-shrink-0" width="20" height="20" src={image("badge-indian-rupee.png")} alt="" />
                Best Prices
              </span>
            </div>
          </div>

          <div className="hero-section-image-container col-12 col-lg-6 d-flex justify-content-center align-items-center" data-aos="fade-left">
            <div className="hero-main-img position-relative rounded-5">
              <img className="hero-section-image rounded-5 img-fluid object-fit-cover w-100" src={image("fruits-pic.jpg")} alt="Fresh fruits and groceries" />

              <div className="hero-section-image-tag-box h-tag position-absolute top-0 start-0 m-3 px-3 py-2 rounded-4">
                <p className="hero-section-image-tag-box-para m-0 fw-bold">MEGA SALE</p>
                <span className="hero-section-image-tag-box-span fw-semibold">Up to 40% Off</span>
              </div>

              <div className="hero-seection-image-tag2-container h-tag d-flex align-items-center position-absolute end-0 top-50 translate-middle-y me-3 px-3 py-2 rounded-4 shadow gap-2">
                <div className="hero-section-image-tag2-img-container d-flex align-items-center justify-content-center">
                  <img className="hero-section-image-tag2-img" width="22" height="22" src={image("leaf green.png")} alt="Fresh" />
                </div>
                <div className="hero-section-image-tag2-text-container">
                  <p className="hero-section-image-tag2-text-para m-0 fw-bold">Quality</p>
                  <span className="hero-section-image-tag2-text-span fw-semibold">Fresh daily</span>
                </div>
              </div>

              <div className="two-image-tag-third-container h-tag d-flex align-items-center position-absolute start-0 bottom-0 m-3 px-3 py-2 rounded-4 shadow gap-2">
                <div className="two-image-tag-third-img-container d-flex align-items-center justify-content-center">
                  <img className="hero-section-image-tag2-img" width="22" height="22" src={image("truck black.png")} alt="Fast delivery" />
                </div>
                <div className="hero-section-image-tag2-text-container">
                  <p className="hero-section-image-tag2-text-para m-0 fw-bold">Delivery</p>
                  <span className="hero-section-image-tag2-text-span fw-semibold">Within 24 hrs</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="benefits-section-parent container-fluid">
        <div className="container-xxl py-4 py-lg-5" data-aos="fade-up">
          <div className="benefits-section row g-3 g-lg-4">
            {benefits.map((item) => (
              <div className="col-12 col-md-6 col-lg-3" key={item.title}>
                <div className="benefits-card premium-card rounded-4 p-4 d-flex flex-column align-items-center justify-content-center text-center gap-2 h-100">
                  <img className="p-2 rounded-circle scale flex-shrink-0" width="40" height="40" src={image(item.img)} alt={item.title} />
                  <h3 className="m-0 fw-bold">{item.title}</h3>
                  <p className="m-0 fw-semibold">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      

{/* CATEGORY SECTION */}
<section className="category-section-parent container-fluid">
  <div
    className="category-section container-xxl d-flex flex-column gap-4 gap-lg-5 py-4 py-lg-5 px-3 px-lg-0 mx-auto"
    data-aos="fade-right"
  >

    <div className="category-section-text d-flex flex-column align-items-center text-center gap-2">
      <span className="category-section-text-span rounded-4 fw-semibold">
        CATEGORIES
      </span>

      <h2 className="category-section-text-heading m-0 fw-bolder">
        Shop By Category
      </h2>

      <p className="category-section-text-para m-0 fw-semibold">
        Everything your kitchen and home needs — neatly organized.
      </p>
    </div>

    <div className="category-section-card row g-3 g-lg-4">
      {categories.map((item, index) => {

        const product = categoryImages[index];

        return (
          <div className="col-6 col-md-4 col-lg-3" key={item.id}>
            <a
              id={`category-section-card-${item.id}`}
              className="category-section-card-link premium-card shadow-sm bg-white rounded-4 overflow-hidden d-flex flex-column justify-content-between text-decoration-none h-100"
              href="/Shop"
            >

              <div className="category-img-container overflow-hidden">
                <img
                  className="category-section-card-img scale rounded-top-4 w-100 h-100"
                  src={product?.thumbnail || image(item.img)}
                  alt={product?.title || item.title}
                />
              </div>

              <div className="category-text-container p-3 w-100 d-flex flex-column justify-content-between flex-grow-1 gap-2">

                <h3 className="category-section-card-heading fw-bold m-0">
                  {product?.title || item.title}
                </h3>

                <p className="category-section-card-para m-0 btn-first fw-semibold d-inline-flex align-items-center gap-2">
                  <span>Shop now</span>
                  <i className="fa-solid fa-arrow-right"></i>
                </p>

              </div>
            </a>
          </div>
        );
      })}
    </div>

  </div>
</section>



      {/* WHY CHOOSE US */}
      <section className="why-us-section-parent container-fluid center">
        <div className="why-us-section container-xxl row px-3 px-lg-0 py-4 py-lg-5 g-4 mx-auto align-items-center">

          <div className="why-us-img-container col-12 col-lg-6 order-2 order-lg-1 overflow-hidden rounded-5" data-aos="fade-right">
            <img className="why-us-img-main img-fluid rounded-5 w-100" src={image("why-bg.jpg")} alt="Why choose Apna Super Baazaar" />
          </div>

          <div className="why-us-text-container col-12 col-lg-6 order-1 order-lg-2 d-flex flex-column justify-content-center gap-3 gap-lg-4" data-aos="fade-left">
            <div className="why-us-text-upper-data-container d-flex flex-column gap-2">
              <span className="why-us-taxt-upper-data-span rounded-4 d-inline-flex align-items-center fw-semibold">WHY US</span>
              <h2 className="why-us-text-upper-data-heading m-0 fw-bolder">
                Why Choose <br />Apna Super Baazaar
              </h2>
              <p className="why-us-text-upper-data-para m-0 fw-semibold">
                We're rooted in the same values as your trusted neighbourhood store — just smarter, faster and online.
              </p>
            </div>

            <div className="why-us-text-card-data-container d-flex flex-column gap-3">
              {reasons.map((item, index) => (
                <div className="why-us-text-card-data-main-container d-flex align-items-center gap-3 rounded-4 p-3" key={item.title}>
                  <div className="why-us-text-card-data-main-count-container d-flex align-items-center justify-content-center rounded-circle flex-shrink-0">
                    <span className="why-us-text-card-data-main-count fw-bold">0{index + 1}</span>
                  </div>
                  <div className="why-us-text-card-data-main-data-container d-flex flex-column justify-content-center">
                    <h5 className="why-us-text-card-data-main-data-heading m-0 fw-bold">{item.title}</h5>
                    <p className="why-us-text-card-data-main-data-para m-0 fw-semibold">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-work-section-parent container-fluid py-4 py-lg-5">
        <div className="how-work-section container-xxl d-flex flex-column gap-4 gap-lg-5 py-2 px-3 px-lg-0 mx-auto" data-aos="fade-left">

          <div className="how-work-text-container d-flex flex-column align-items-center text-center gap-2">
            <span className="how-work-text-span rounded-4 fw-semibold">HOW IT WORKS</span>
            <h2 className="how-work-text-heading m-0 fw-bolder">Shopping Made Simple</h2>
            <p className="how-work-text-para m-0 fw-semibold">Three easy steps from cart to kitchen.</p>
          </div>

          <div className="how-work-card-container row g-3 g-lg-4 justify-content-center">
            {steps.map((item, index) => (
              <div className="col-12 col-md-6 col-lg-4" key={item.title}>
                <div className="how-work-card premium-card p-4 p-lg-5 rounded-5 shadow-sm d-flex align-items-center justify-content-center text-center flex-column gap-2 h-100">
                  <img className="how-work-card-data-img scale p-2 rounded-circle flex-shrink-0" width="48" height="48" src={image(item.img)} alt={item.title} />
                  <h3 className="how-work-card-data-heading fw-bold m-0 mt-2">{item.title}</h3>
                  <p className="how-work-card-data-para m-0">{item.text}</p>
                  <div className="how-work-card-number-container d-flex align-items-center justify-content-center">
                    <span className="how-work-card-number">0{index + 1}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CUSTOMER FEEDBACK */}
      <section className="feedback-section-parent center container-fluid">
        <div className="feedback-section container-xxl d-flex flex-column py-4 py-lg-5 gap-3 gap-lg-4 px-3 px-lg-0 mx-auto" data-aos="fade-right">

          <div className="feedback-text-container d-flex flex-column align-items-center text-center gap-2">
            <span className="feedback-text-span rounded-4 fw-semibold">LOVED BY FAMILIES</span>
            <h2 className="feedback-text-heading fw-bolder m-0">What Our Customers Say</h2>
            <p className="feedback-text-para m-0 fw-semibold">Real stories from people who shop with us every week.</p>
          </div>

          <div className="feedback-card-container container-xxl row g-3 g-lg-4">
            {reviews.map((item) => (
              <div className="feedback-card-data-container col-12 col-md-6 col-lg-3 py-3" key={item.name}>
                <div className="feedback-main-card p-4 rounded-4 d-flex flex-column justify-content-between gap-3 premium-card h-100">
                  <div className="feedback-card-data-upper-container d-flex flex-column gap-3">
                    <div className="feedback-card-data-upper-rating-container d-flex align-items-center justify-content-between">
                      <div className="feedback-card-data-upper-ratting-data-container d-flex align-items-center gap-2">
                        <div className="feedback-card-data-upper-ratting-data-img d-flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <i className="fa-solid fa-star" key={star}></i>
                          ))}
                        </div>
                        <span className="feedback-card-data-upper-ratting-data-span fw-bold">{item.rating}</span>
                      </div>
                      <img className="feedback-card-data-upper-rating-img flex-shrink-0" height="24" width="24" src={image("quote.png")} alt="quote" />
                    </div>
                    <p className="feedback-card-data-upper-ratting-para m-0 fw-medium">"{item.text}"</p>
                  </div>
                  <div className="feedback-card-data-lower-container d-flex align-items-center gap-3 pt-2">
                    <span className="feedback-card-data-lower-span rounded-circle flex-shrink-0">{item.initials}</span>
                    <div className="feedback-card-data-lower-data-container">
                      <h5 className="feedback-card-data-lower-data-heading fw-bold m-0">{item.name}</h5>
                      <p className="feedback-card-data-lower-data-para m-0 fw-semibold">Verified Buyer</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* PERSONAL ASSISTANCE */}
      <section className="personal-assistance-section-parent container-fluid">
        <div className="personal-assistance-section container-xxl py-4 py-lg-5 px-3 px-lg-0 mx-auto" data-aos="fade-up">
          <div className="personal-assistance-section-card-container d-flex flex-column flex-lg-row align-items-start align-items-lg-center justify-content-between gap-4 p-4 p-lg-5 rounded-5">

            <div className="personal-assistance-text-container d-flex flex-column gap-3">
              <div className="personal-assistance-text-head-container d-inline-flex align-items-center gap-2 rounded-4">
                <img className="personal-assistance-text-head-img flex-shrink-0" width="18" height="18" src={image("phone black.png")} alt="Phone" />
                <span className="personal-assistance-text-head-span fw-semibold">Personal Assistance</span>
              </div>
              <h2 className="personal-assistance-text-heading m-0 fw-bolder">
                Prefer Calling? <br />We're Happy To Help.
              </h2>
              <p className="personal-assistance-text-para m-0 fw-semibold">
                Our Call & Order service is available every day between 10 AM to 7 PM.
                <br className="d-none d-md-block" />
                Tell us what you need — we'll handle the rest.
              </p>
            </div>

            <div className="personal-assistance-button-container d-flex flex-wrap align-items-center gap-3">
              <a href="tel:+917248543902" className="personal-assistance-button-callnow-container btn-second text-decoration-none d-inline-flex align-items-center gap-2">
                <img className="personal-assistance-button-callnow-img flex-shrink-0" width="18" height="18" src={image("phone green.png")} alt="Phone" />
                <span className="personal-assistance-button-callnow-span">Call Now</span>
              </a>
              <a href="/contact" className="personal-assistance-button-contactus-container btn-first text-decoration-none d-inline-flex align-items-center">
                <span className="personal-assistance-button-contactus-span">Contact Us</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section className="membership-section-parent container-fluid py-4 py-lg-5">
        <div className="membership-section container-xxl row g-4 g-lg-5 mx-auto align-items-center">

          <div className="membership-text-container col-12 col-md-6 d-flex flex-column justify-content-center gap-3 gap-lg-4" data-aos="fade-right">
            <div className="membership-text-data-container d-flex flex-column gap-2 gap-lg-3">
              <span className="membership-text-data-span rounded-4 fw-semibold">MEMBERSHIP</span>
              <h2 className="membership-text-data-heading fw-bolder m-0">
                Join the Apna Super <br />Baazaar Family
              </h2>
              <p className="membership-text-data-para m-0 fw-semibold">
                Become part of a community that saves smartly and shops happily.
              </p>
            </div>

            <div className="membership-text-card-container row g-2 g-lg-3">
              {membershipBenefits.map((item) => (
                <div className="col-12 col-sm-6" key={item.text}>
                  <div className="membership-text-card-data-container rounded-4 d-flex align-items-center gap-2 p-2 p-lg-3 h-100">
                    <img className="membership-text-card-data-img bg-white rounded-circle p-1 flex-shrink-0" width="30" height="30" src={image(item.img)} alt="" />
                    <span className="membership-text-card-data-span fw-semibold">{item.text}</span>
                  </div>
                </div>
              ))}
            </div>

            <a className="membership-text-button-link btn-first text-decoration-none d-inline-flex align-items-center justify-content-center" href="/login">
              Login / Signup →
            </a>
          </div>

          <div className="col-12 col-md-6 d-flex justify-content-center align-items-center" data-aos="fade-left">
            <div className="membership-card-container d-flex flex-column justify-content-between rounded-5 position-relative overflow-hidden p-3 p-sm-4">

              <div className="membership-card-head-container d-flex justify-content-between align-items-start gap-2">
                <div className="d-flex align-items-center gap-2">
                  <div className="membership-card-head-img-container rounded-3 d-flex justify-content-center align-items-center flex-shrink-0">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="#181512">
                      <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
                    </svg>
                  </div>
                  <div className="membership-card-heading-container d-flex flex-column">
                    <span className="membership-card-heading-span text-uppercase fw-bold">WELCOME TO</span>
                    <h3 className="membership-card-heading fw-bold m-0 text-white">Apna Super Bazaar</h3>
                  </div>
                </div>
                <span className="membership-card-head-span fw-bold flex-shrink-0">GOLD MEMBER</span>
              </div>

              <div className="chip-section d-flex align-items-center gap-3 my-2">
                <div className="sim-chip flex-shrink-0"></div>
                <svg className="sparkle-icon flex-shrink-0" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#00E599" strokeWidth="2">
                  <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2z" />
                </svg>
              </div>

              <div className="membership-card-card-container d-flex justify-content-around align-items-center p-2 rounded-4">
                <div className="membership-card-card-data-container text-center">
                  <span className="membership-card-card-data-span fw-bolder text-yellow d-block">5%</span>
                  <p className="membership-card-card-data-para m-0">Cashback</p>
                </div>
                <div className="benefit-divider"></div>
                <div className="membership-card-card-data-container text-center">
                  <span className="membership-card-card-data-span fw-bolder text-white d-block">FREE</span>
                  <p className="membership-card-card-data-para m-0">Delivery</p>
                </div>
                <div className="benefit-divider"></div>
                <div className="membership-card-card-data-container text-center">
                  <span className="membership-card-card-data-span fw-bolder text-green d-block">24/7</span>
                  <p className="membership-card-card-data-para m-0">Priority</p>
                </div>
              </div>

              <div className="membership-card-footer-container d-flex justify-content-between align-items-end pt-2 mt-1">
                <div className="membership-card-footer-data-text-container">
                  <span className="membership-card-footer-data-text-span d-block fw-bold">MEMBER NAME</span>
                  <h6 className="membership-card-footer-data-text-heading m-0 text-white fw-bold">YOUR NAME HERE</h6>
                </div>
                <div className="membership-card-footer-data-year-container text-end">
                  <span className="membership-card-footer-data-text-span d-block fw-bold">MEMBERSHIP ID</span>
                  <span className="membership-card-footer-data-year text-white fw-bold">•••• 2026</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* FRESH DEALS */}
      <section className="get-fresh-deals-section-parent container-fluid py-4 py-lg-5">
        <div className="get-fresh-deals-section container-xxl d-flex justify-content-center align-items-center" data-aos="fade-right">
          <div className="get-fresh-deals-data-container bg-white rounded-5 d-flex flex-column align-items-center justify-content-center text-center gap-3 p-4 p-sm-5 w-100">

            <div className="get-fresh-deals-data-img-container d-flex justify-content-center align-items-center">
              <img className="get-fresh-deals-data-img rounded-circle p-2" width="48" height="48" src={image("mail black.png")} alt="Email Icon" />
            </div>

            <h2 className="get-fresh-deals-data-heading m-0 fw-bolder">Get Fresh Deals In Your Inbox</h2>
            <p className="get-fresh-deals-data-span m-0 fw-semibold">
              Be the first to know about new offers, combos and seasonal arrivals.
            </p>

            <form onSubmit={handleSubscribe} className="get-fresh-deals-data-email-container d-flex flex-column flex-sm-row align-items-center justify-content-center w-100 gap-2 mt-2">
              <input
                className="get-fresh-deals-data-email-bar form-control"
                type="email"
                placeholder="Enter email"
                aria-label="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="get-fresh-deals-data-button btn-first flex-shrink-0">
                Subscribe
              </button>
            </form>

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section-parent py-4 py-lg-5 container-fluid">
        <div className="faq-section d-flex align-items-center container-xxl gap-4 flex-column mx-auto" data-aos="fade-left">

          <div className="faq-text-container d-flex flex-column align-items-center gap-2 text-center">
            <span className="faq-text-span fw-semibold rounded-4">FAQ</span>
            <h2 className="faq-text-heading fw-bolder m-0">Frequently Asked Questions</h2>
            <p className="faq-text-para m-0 fw-semibold">Everything you need to know before you shop.</p>
          </div>

          <div className="faq-card-container d-flex flex-column gap-3 w-100">
            {faqs.map((item) => (
              <details className="faq-card-data-question-ans-container p-3 p-lg-4 rounded-4" key={item.question}>
                <summary className="faq-card-data-question-container d-flex justify-content-between align-items-center gap-3">
                  <span className="faq-card-data-question-summary fw-bold m-0">{item.question}</span>
                  <i className="fa-solid fa-chevron-down faq-icon"></i>
                </summary>
                <p className="faq-card-data-question-ans-para m-0 fw-medium">{item.answer}</p>
              </details>
            ))}
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="in-touch-section-parent container-fluid py-4 py-lg-5">
        <div className="in-touch-section d-flex flex-column align-items-center container-xxl gap-4 gap-lg-5 mx-auto" data-aos="fade-up">

          <div className="in-touch-text-container d-flex flex-column align-items-center gap-2 text-center">
            <span className="in-touch-text-span rounded-4 fw-semibold">GET IN TOUCH</span>
            <h2 className="in-touch-text-heading fw-bolder m-0">We'd Love To Hear From You</h2>
            <p className="in-touch-text-para m-0 fw-semibold">Have a question or feedback? Reach out — we're listening.</p>
          </div>

          <div className="in-touch-card-container container-xxl row g-3 g-lg-4 justify-content-center">
            {contactCards.map((item) => (
              <div className="col-12 col-md-6 col-lg-4" key={item.title}>
                <a href={item.link} target={item.title === "Visit Us" ? "_blank" : undefined} rel={item.title === "Visit Us" ? "noreferrer" : undefined} className="in-touch-card-data-container bg-white p-4 rounded-5 text-decoration-none premium-card d-flex flex-column align-items-center text-center justify-content-center gap-3 h-100">
                  <img className="in-touch-card-data-img p-2 rounded-circle scale flex-shrink-0" height="40" width="40" src={image(item.img)} alt={item.title} />
                  <h3 className="in-touch-card-data-heading m-0">{item.title}</h3>
                  <p className="in-touch-card-data-para m-0 fw-medium">{item.text}</p>
                </a>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;
