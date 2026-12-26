import Reveal from "../common/Reveal";

const ExperienceTimeline = () => (
  <Reveal className="card">
    <div className="timeline">

      <div className="timeline-item">
        <span className="timeline-dot" />
        <h3>Full-Stack / MERN Developer</h3>
        <div className="timeline-meta">
          <span>Axonaio Technologies Pvt. Ltd.</span>
          <span className="timeline-period">
            <time dateTime="2025-03">Mar 2025</time> – Present
            {/* <span aria-hidden="true">·</span>
            Hyderabad */}
          </span>
        </div>
        <ul>
          <li>
            Delivered full-stack product features across React interfaces,
            Node.js APIs, and data-driven application workflows.
          </li>
          <li>
            Implemented reusable components, authentication, and role-based
            access control with a focus on maintainability and production
            readiness.
          </li>
        </ul>
      </div>
      <div className="timeline-item">
        <span className="timeline-dot" />
        <h3>Web Developer</h3>
        <div className="timeline-meta">
          <span>SM Web Solutions Pvt. Ltd.</span>
          <span className="timeline-period">
            <time dateTime="2024-04">Apr 2024</time> –
            <time dateTime="2025-02">Feb 2025</time>
            <span aria-hidden="true">·</span>
            Delhi
          </span>
        </div>
        <ul>
          <li>
            Developed and maintained web application features using React.js,
            Redux, Node.js, Express.js, and MongoDB.
          </li>
          <li>
            Delivered UI updates and REST API integrations, implemented
            authentication flows, and resolved application issues.
          </li>
        </ul>
      </div>
      
    </div>
  </Reveal>
);

export default ExperienceTimeline;
