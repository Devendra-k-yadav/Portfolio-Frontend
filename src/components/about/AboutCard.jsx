import Reveal from "../common/Reveal";

const AboutCard = () => (
  <div className="about-grid">
    <Reveal className="about-visual card">
      <img src="/dev.jpeg" alt="Developer workspace with multiple screens" />
    </Reveal>
    <Reveal className="card">
      <p>
        I&apos;m a Full-Stack Developer with 2+ years of professional experience in building modern, scalable and user-focused web applications. My expertise includes frontend development, backend API engineering, database management, authentication systems and third-party integrations.

I also work on AI-powered application features, integrating generative AI APIs into practical web products. I focus on writing maintainable code, solving real-world problems and building reliable application architectures.
      </p>
      <div className="about-list">
        {[
          ["⌖", "Location", "India"],
          ["◷", "Experience", "2+ Years"],
          ["▣", "Education", "BCA (M.G. Kashi Vidyapith)"],
          ["◆", "Education", "MCA from IGNOU"],
          ["◆", "Education", "PGDCA from Udai Pratap Autonomous College"],
        ].map(([icon, label, value]) => (
          <div className="about-item" key={`${label}-${value}`}>
            <span className="about-item-icon">{icon}</span>
            <small>{label}</small>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <div className="about-details-extra">
        <p>
          I also work with modern development and delivery tools including Git,
          GitHub, Postman, Docker, CI/CD concepts and cloud deployment workflows.
          I use AI coding tools to improve productivity while keeping engineering
          decisions and code quality under control.
        </p>
        <div className="skills about-skills">
          {[
            "Clean Architecture",
            "REST APIs",
            "Authentication",
            "RBAC",
            "Responsive UI",
            "Performance",
          ].map((skill) => (
            <span className="skill" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  </div>
);

export default AboutCard;
