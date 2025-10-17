import React from 'react';
import './Contacts.css';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contacts = () => {
  return (
    <div className="contacts-container">
      <h2>Contact Information</h2>
      <table className="contact-table">
        <tbody>
          <tr>
            <td><FaEnvelope className="icon" /></td>
            <td>Email:</td>
            <td><a href="mailto:rutuja@example.com">rutuja.parkhi23@pcu.edu.in</a></td>
          </tr>
          <tr>
            <td><FaPhone className="icon" /></td>
            <td>Phone:</td>
            <td>+91 7020057520</td>
          </tr>
          <tr>
            <td><FaMapMarkerAlt className="icon" /></td>
            <td>Location:</td>
            <td>Pune, Maharashtra, India</td>
          </tr>
          <tr>
            <td><FaLinkedin className="icon" /></td>
            <td>LinkedIn:</td>
            <td>
              <a href="https://www.linkedin.com/in/rutuja-parkhi-046392385?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
                linkedin.com/in/your-profile
              </a>
            </td>
          </tr>
          <tr>
            <td><FaGithub className="icon" /></td>
            <td>GitHub:</td>
            <td>
              <a href="https://github.com/Rutuja1211" target="_blank" rel="noopener noreferrer">
                github.com/your-username
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Contacts;

