import "../App.css";

const WorkStep = ({ number, title, description, imageUrl, imageAlt, isReversed }) => {
  const stepClassName = `work-step ${isReversed ? 'reversed' : ''}`;

  return (
    <div className={stepClassName}>
      <div className="work-step-text">
        <h2 className="display-font">{`${number}# ${title}`}</h2>
        <p className="text-font">{description}</p>
      </div>
      <div className="work-step-image-wrapper">
        <img src={imageUrl} alt={imageAlt} className="work-step-image" />
      </div>
    </div>
  );
};

export default WorkStep;