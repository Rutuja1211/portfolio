import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-container">
      <h2>About Me</h2>
      <p className="about-text">
        Hi! I'm <b>Rutuja</b>, a curious and enthusiastic student currently exploring the world of web development. 
        I love learning new technologies, experimenting with creative projects, and improving my coding skills. 
        Besides studying, I enjoy music, travelling, drawing, and discovering new things every day. 
        I'm always excited to take on challenges, learn from experiences, and grow both academically and personally.
      </p>

      <h3>My Interests</h3>

      <div className="interests">
        <div className="interest">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1055/1055646.png"
            alt="Coding"
          />
          <p>Coding</p>
        </div>

        <div className="interest">
          <img
            src="https://cdn-icons-png.flaticon.com/512/552/552721.png"
            alt="Singing"
          />
          <p>Singing</p>
        </div>

        <div className="interest">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2329/2329983.png"
            alt="Travelling"
          />
          <p>Travelling</p>
        </div>

        <div className="interest">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3659/3659899.png"
            alt="Drawing"
          />
          <p>Drawing</p>
        </div>
      </div>
    </div>
  );
}

export default About;









