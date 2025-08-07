import { FaFacebookSquare, FaInstagramSquare, FaYoutube } from "react-icons/fa";
import './App.css';

const Hero = () => (
  <section className="hero">
    <div className="hero-content">
      <h1 className="display-font">Spark your brand's imaginative flair with us</h1>
      <p className="text-font">Our team combines strategy, design, and technology to breathe life into your brand. Collaborate with us to leave a lasting impression on your audience.</p>
      <form className="hero-form">
        <input type="email" placeholder="Enter your Email" />
        <button type="submit">Join</button>
      </form>
    </div>
    <div className="hero-graphics">
      <img src="/images/slogan-line.png" alt="slogan-line" className="slogan-line" />
      <img src="/images/hero-left-line.png" alt="left-line" className="hero-left-line" />
      <img src="/images/hero-right-line.png" alt="right-line" className="hero-right-line" />
      <img src="/images/hero-left-hands.png" alt="left-hands" className="hero-left-hands" />
      <img src="/images/hero-right-hands.png" alt="right-hands" className="hero-right-hands" />
      <img src="/images/switch.png" alt="left-switch" className="left-switch" width="44px" height="70px" />
      <img src="/images/switch.png" alt="right-switch" className="right-switch" width="67px" height="105px" />
      <FaFacebookSquare size="40px" color="#FF60E6" className="left-facebook" />
      <FaFacebookSquare size="25px" color="#FF60E6" className="right-facebook" />
      <FaInstagramSquare size="25px" color="#FF60E6" className="instagram" />
      <FaYoutube size="30px" color="#FF60E6" className="youtube" />
    </div>
  </section>
);

export default Hero; 