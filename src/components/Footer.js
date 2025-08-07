import { FaInstagram, FaFacebook, FaLinkedin } from 'react-icons/fa';
import '../App.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-top">
      <h1 className="footer-heading display-font">We are waiting for you to contact us</h1>
      <p className="footer-subheading text-font">
        You can write to us at any time and get an instant response.
      </p>
      <form className="footer-form">
        <input type="email" placeholder="Enter your Email" aria-label="Enter your Email" />
        <button type="submit">Join</button>
      </form>
    </div>

    <div className="footer-bottom">
      <div className="footer-copyright">
        <p>&copy; Copywriting</p>
      </div>
      <nav className="footer-nav text-font">
        <a href="#partners">Partners</a>
        <a href="#how-we-work">How we Work</a>
        <a href="#review">Review</a>
        <a href="#charity">Charity</a>
      </nav>
      <div className="footer-social">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <FaInstagram size="32px" />
        </a>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <FaFacebook size="32px" />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedin size="32px" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;