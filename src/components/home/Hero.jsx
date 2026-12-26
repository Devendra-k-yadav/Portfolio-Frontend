import Reveal from "../common/Reveal";
import ProfileCard from "./ProfileCard";
import QuickStats from "./QuickStats";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <Reveal>
          <div className="eyebrow">
            <span className="dot" /> Available for opportunities
          </div>
          <h1 className="hero-title">
            Full-Stack <span className="gradient">Developer.</span>
          </h1>
          <p className="hero-specialty">
            MERN Stack Developer <span aria-hidden="true">·</span> AI Enthusiast
          </p>
          <ul className="hero-skills" aria-label="Technologies and skills">
            {[
              "React.js",
              "Node.js",
              "Express.js",
              "MongoDB",
              "JavaScript",
              "TypeScript",
              "HTML5",
              "CSS3",
              "AWS S3",
              "REST APIs",
              "Git",
              "Responsive Web Design",
            ].map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <p>
            I&apos;m <strong>Devendra Yadav</strong>, a Full Stack MERN Developer with <strong>2+ years of experience</strong> building responsive React applications, secure Node.js APIs and production-ready web solutions.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View My Work ↗
            </a>
            <a className="btn btn-secondary" href="#contact">
              Hire Me
            </a>
            <a
              className="btn btn-resume"
              href="/MERN_Stack_Developer(Devendra).pdf"
              download="Devendra-Yadav-Resume.pdf"
            >
              ↓ Download Resume
            </a>
          </div>
          <QuickStats />
        </Reveal>
        <ProfileCard />
      </div>
    </section>
  );
};

export default Hero;
