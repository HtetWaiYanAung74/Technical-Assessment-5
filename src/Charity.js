import './App.css';
const iconPlaceholders = Array.from({ length: 10 });

const Charity = () => (
  <section className="charity" id="charity">
    <div className="charity-visual-content">
      <div className="icon-grid">
        {iconPlaceholders.map((_, index) => (
          <div key={index} className="icon-placeholder" />
        ))}
      </div>
      <p className="visual-content-text text-font">
        We've participated in events for children's education, health initiatives, and disaster relief. We're dedicated to ongoing involvement and exploring new opportunities.
      </p>
    </div>
    <div className="charity-text-content">
      <h2 className="display-font">Charity</h2>
      <p className="text-font">Our creative agency supports charities globally, using our skills in branding, marketing, and social media to make a positive impact on local communities and raise awareness about important causes.</p>
    </div>
  </section>
);

export default Charity;