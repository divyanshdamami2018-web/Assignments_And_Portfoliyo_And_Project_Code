import React from "react";
import HomeImage from "../../assets/images.png";
import "./Home.css";
const Home = () => {
  return (
    <>
      <section id="home">
        <div className="home">
          <div className="card1">
            <h3>Available for work</h3>
            <h1>
              Hi, I'm <span>DIV</span>
            </h1>

            <h2>
              Freelance UI/UX Designer & Frontend Developer. I design and build
              digital products that people love to use — fast, clean, and
              accessible.
            </h2>
            <div className="button">
              <button className="button1"> view my work</button>
              <button className="button2"> Get in Touch </button>
            </div>

            <div className="project1">
              <h2>34+</h2>
              <h2>21+</h2>
              <h2>5y</h2>
            </div>
            <div className="project2">
              <h3>Projects done</h3>
              <h3>Happy clients</h3>
              <h3>Experience</h3>
            </div>
          </div>

          <div className="pic">
            <img src={HomeImage} alt="Home" />
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
