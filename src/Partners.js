import React, { useState } from "react";
import { FaTwitter } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import "./App.css";

const Partners = () => {
  const [partners] = useState([
    {
      logo: <FaTwitter color="blue" className="twitter" size="32px" />,
      duration: "2008 — TODAY",
      description: "Provides communication between the agency and brands. Collects customer feedback and encourages discussion about the product, which helps improve it."
    },
    {
      logo: <FaPinterest color="red" size="40px" />,
      duration: "2012 — TODAY",
      description: "Provide unlimited access to artist and designer boards. Provides communication with them and creative partnership. Provides participation in creative conferences."
    }
  ]);

  return (
    <section className="partners" id="partners">
      <h1 className="display-font">Contact us today to explore partnership opportunities!</h1>
      <div className="partner-content">
        <div className="title-description">
          <h2 className="display-font">Partners:</h2>
          <p className="text-font">Our creative agency forms strong partnerships with diverse businesses, from startups to global brands, based on trust, respect, and a shared vision for success.</p>
        </div>
        <div className="partners-cards">
          { partners.map((partner, index) => (
            <article key={index} className="card">
              <div className="logo-time">
                {partner.logo}
                <p className="duration text-font">{partner.duration}</p>
              </div>
              <div className="description text-font">{partner.description}</div>
            </article>
          ))}
        </div>
      </div>
      <div className="partner-graphics">
        <img src="/images/partner-vector.png" alt="partner-vector" className="partner-vector" />
        <img src="/images/opportunities-vector.png" alt="opportunities-vector" className="opportunities-vector" />
      </div>
    </section>
  );
}

export default Partners; 