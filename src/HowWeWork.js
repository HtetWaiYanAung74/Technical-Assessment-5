import WorkStep from "./components/WorkStep";
import { workStepsData } from "./constants/workStepData";
import "./App.css";

const HowWeWork = () => (
  <div id="how-we-work">
    <section className="section-one">
      <div className="platform-hero-content">
        <h1 className="display-font">
          Making it big on any Platform is tougher than you think
        </h1>
      </div>
      <div className="illustration-image">
        <img src="/images/Illustration & Image.png" alt="Illustration" />
      </div>
    </section>
    <section className="section-two">
      <div className="decoration-wrapper">
        <img src="/images/left-hands.png" alt="" className="deco-hand hand-left" />
        <img src="/images/right-hands.png" alt="" className="deco-hand hand-right" />
        <img src="/images/left-line.png" alt="" className="deco-hand left-line" />
        <img src="/images/right-line.png" alt="" className="deco-hand right-line" />
        <img src="/images/like.png" alt="" className="deco-icon icon-left" />
        <img src="/images/like.png" alt="" className="deco-icon icon-right" />
      </div>
      <div className="platform-hero-content">
        <h1 className="display-font">
          We do it for you. No more struggling to grow on any Platform
        </h1>
        <h3 className="display-font">
          Work with our expert strategists writers, editors, and producers to create content that transforms your content
        </h3>
        <p className="text-font">
          No managing a team of freelancers or spending countless hours trying to master all the skillsets Platform requires - all you need is The Creator
        </p>
      </div>
    </section>
    <section className="section-three">
      <div className="container">
        {workStepsData.map((step, index) => (
          <WorkStep
            key={step.id}
            number={step.number}
            title={step.title}
            description={step.description}
            imageUrl={step.imageUrl}
            imageAlt={step.imageAlt}
            isReversed={index % 2 !== 0}
          />
        ))}
      </div>
    </section>
  </div>
);

export default HowWeWork;