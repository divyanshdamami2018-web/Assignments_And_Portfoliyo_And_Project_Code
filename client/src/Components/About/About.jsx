import React from "react";
import "./About.css";
import HomeImage from "../../assets/images.png";
const About = () => {
  return (
    <>
      <section id="about">
        <div className="about">
          <div className="img">
            <img src={HomeImage} alt="Home" />
          </div>
          <div className="about_1">
            <h3>About Me</h3>
            <h1> A bit about who I am </h1>
            <p>
              I'm DIV, a freelance designer and frontend developer based in
              Paris with 5 years of experience shipping digital products for
              startups, agencies, and scale-ups across Europe. I thrive at the
              intersection of great design and clean code. I believe great
              interfaces are invisible — they get out of the user's way. My work
              is fast, accessible and built to last. When I'm not coding, you'll
              find me hiking or hunting for a good espresso.
            </p>
            <h2>STAC K & TOOLS</h2>
            <div className="Button">
              <button>TailwindCSS</button>
              <button> Alpine.js</button>
              <button> Figma</button>
              <button> HTML/CSS</button>
              <button> JavaScript</button>
              <button> Symfony</button>
              <button> Framer</button>
              <button> Webflow</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
