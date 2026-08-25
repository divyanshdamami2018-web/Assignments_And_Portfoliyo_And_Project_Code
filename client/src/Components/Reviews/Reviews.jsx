import React from "react";
import "./Reviews.css";

const Reviews = () => {
  return (
    <section id="reviews">
    <div className="reviews">
      <h3>SOCIAL PROOF</h3>
      <h1>What clients say</h1>

      <div className="card">
        <div className="card_1">
          <p>
            "Eliott delivered our redesign in record time and the quality blew
            us away. Our conversion rate jumped 28% in the first month.
            Absolutely recommend."
          </p>

          <h4>Sarah Müller</h4>
          <span>CPO, Novu</span>
        </div>

        <div className="card_2">
          <p>
            "Working with Eliott is a dream. He asks the right questions, moves
            fast, and the final result always exceeds what we imagined. Our best
            hire of 2024."
          </p>

          <h4>Thomas Renault</h4>
          <span>Founder, Finlo</span>
        </div>

        <div className="card_3">
          <p>
            "We had a tight deadline and a vague brief. Eliott turned both into
            a polished site in under two weeks. Clean code, zero hand-holding
            needed."
          </p>

          <h4>Camille Dufresne</h4>
          <span>Creative Director, Orea</span>
        </div>
      </div>
    </div>
    </section>
  );
};

export default Reviews;