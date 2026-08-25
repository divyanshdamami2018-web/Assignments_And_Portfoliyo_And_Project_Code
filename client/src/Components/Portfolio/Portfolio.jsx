import React from "react";
import "./Portfolio.css";

import portfolio1 from "../../assets/portfolio1.png";
import portfolio2 from "../../assets/portfolio2.png";
import portfolio3 from "../../assets/portfolio3.png";

const Portfolio = () => {
  return (
    <section id="portfolio" className="portfolio">
      <div className="heading">
        <h3>
          PORTFOLIO
        </h3>
        <h1>Selected work</h1>
      </div>
      {/* Left Side */}
      <div className="main">
        <div className="portfolio-left">

          <div className="portfolio-card">
            <img src={portfolio1} alt="Portfolio" />

            <div className="portfolio-content">

              <div className="portfolio-tags">
                <button>Saas</button>
                <button>Figma</button>
                <button>Tailwind</button>
              </div>

              <h1>Novu — SaaS Dashboard</h1>

              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi quis, odit nam aperiam fugiat optio libero. Nisi, minus officiis eius odio tempora velit fugit at, id labore ut libero reiciendis!

                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa ducimus repudiandae eligendi veritatis dicta quo fuga fugiat autem tempore perspiciatis illo doloremque est labore, molestiae eius, voluptatum ex aut quibusdam.

                Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur neque ipsum eveniet eligendi dolores, dicta beatae? Velit iusto nemo praesentium architecto, ipsa excepturi facere quisquam, reprehenderit a cumque sapiente? Laudantium!
              </p>

              <button className="portfolio-btn">
                View case study →
              </button>

            </div>
          </div>

        </div>

        {/* Right Side */}

        <div className="portfolio-right">

          <div className="portfolio-card_small">

            <img src={portfolio2} alt="Portfolio" />

            <div className="portfolio-content">

              <div className="portfolio-tags">
                <button>Fintech</button>
                <button>Landing Page</button>
              </div>

              <h2>Finlo — Fintech App</h2>

              <p>
                Marketing site and onboarding flow for a personal finance app targeting young professionals. Tailwind CSS + Alpine.js.
              </p>

              <button className="portfolio-btn">
                View case study →
              </button>

            </div>

          </div>

          <div className="portfolio-card_small">

            <img src={portfolio3} alt="Portfolio" />

            <div className="portfolio-content">

              <div className="portfolio-tags">
                <button>Agency</button>
                <button>Animation</button>
              </div>

              <h2>Orea — Creative Agency</h2>

              <p>
                Bold editorial site for a Paris-based branding studio. Scroll-driven animations and custom cursor to match their premium positioning.
              </p>

              <button className="portfolio-btn">
                View case study →
              </button>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Portfolio;