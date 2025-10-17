import React from "react";
import myPhoto from './images/myphoto.jpg'; // Correct path to your image
import "./Home.css"; // Your CSS file
 // "../" because Home.js is inside components

function Home() {
  return (
    <section className="home-section">
      <div className="home-container">
        <div className="home-image">
          <img src={myPhoto} alt="Rutuja" className="home-image" />
        </div>

        <div className="home-content">
          <h1>Rutuja Parkhi</h1>
          <h3>B.Tech Student | TY B.Tech - Division B</h3>
          <p>
            I’m a passionate student pursuing my Bachelor of Technology at
            Pimpri Chinchwad University. I love designing creative, responsive
            web applications and exploring modern front-end technologies. I’m
            continuously learning, creating, and improving with every project I
            work on.
          </p>

          <div className="button-group">
            <a href="https://www.linkedin.com/in/rutuja-parkhi-046392385?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="btn linkedin" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/Rutuja1211" className="btn github" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
