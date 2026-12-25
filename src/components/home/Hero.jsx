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
          <h1
            className="hero-title"
            aria-label="Full stack | MERN Stack Developer | AI Enthusiast | React.js | Node.js | Express.js | MongoDB | JavaScript | HTML5 | CSS3 | AWS S3 | REST APIs | Git | Responsive Web Design"
          >
            <span className="gradient" aria-hidden="true">
              𝓕𝓾𝓵𝓵 𝓼𝓽𝓪𝓬𝓴 | 𝓜𝓔𝓡𝓝 𝓢𝓽𝓪𝓬𝓴 𝓓𝓮𝓿𝓮𝓵𝓸𝓹𝓮𝓻 | 𝓐𝓘
              𝓔𝓷𝓽𝓱𝓾𝓼𝓲𝓪𝓼𝓽 | 𝓡𝓮𝓪𝓬𝓽.𝓳𝓼 | 𝓝𝓸𝓭𝓮.𝓳𝓼 | 𝓔𝔁𝓹𝓻𝓮𝓼𝓼.𝓳𝓼 |
              𝓜𝓸𝓷𝓰𝓸𝓓𝓑 | 𝓙𝓪𝓿𝓪𝓢𝓬𝓻𝓲𝓹𝓽 | 𝓗𝓣𝓜𝓛5 | 𝓒𝓢𝓢3 | 𝓐𝓦𝓢 𝓢3 |
              𝓡𝓔𝓢𝓣 𝓐𝓟𝓘𝓼 | 𝓖𝓲𝓽 | 𝓡𝓮𝓼𝓹𝓸𝓷𝓼𝓲𝓿𝓮 𝓦𝓮𝓫 𝓓𝓮𝓼𝓲𝓰𝓷
            </span>
          </h1>
          <p>
            I&apos;m <strong>Devendra Yadav</strong>, a Full Stack MERN Developer with <strong>2+ years of experience</strong> building responsive React applications, secure Node.js APIs and production-ready web solutions.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View My Work ↗
            </a>
            <a className="btn btn-secondary" href="#contact">
              Contact Me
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
