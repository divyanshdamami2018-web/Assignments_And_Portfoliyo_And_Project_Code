import React from "react";
import "./Contact.css";
const Contact = () => {
  return (
    <>
      <section id="contact">
        <div className="contact">
          <div className="contact-info">
            <h3>get In Touch</h3>
            <h1>Let's work</h1>
            <h1>togother</h1>

            <p>
              I'm open to UI/UX and frontend missions, short or long-term.
              Landing page, full product redesign, or just a second pair of eyes
              — let's talk.
            </p>
            <div className="mail">
              <p>div@gmail.com</p>
              <p>linkedin.com/in/DIV</p>
              <p>github.com/DIV</p>
            </div>
          </div>
          <div className="contact-form">
            <input type="text" placeholder="Name : Jane Smith" />
            <input type="text" placeholder="Email : jane@company.com" />
            <input type="text" placeholder="Subject : Project inquiry" />
            <input
              type="text"
              placeholder="Message : Tell me about your project "
            />
            <button>Send message ➡️</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
