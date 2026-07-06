import { useState } from 'react';
import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

const ProjectGrid = () => {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);

  const goTo = (index) => {
    if (index === current || fading) return;
    setFading(true);
    setTimeout(() => {
      setCurrent(index);
      setFading(false);
    }, 250);
  };

  const prev = () => goTo(current - 1);
  const next = () => goTo(current + 1);

  return (
    <section className="projects-section">
      <h2>My Projects</h2>
      <p className="section-subtitle">A collection of my recent work</p>

      <div className="carousel-wrapper">
        <div className={`carousel-card ${fading ? 'fade-out' : 'fade-in'}`}>
          <ProjectCard project={projects[current]} />
        </div>

        <div className="carousel-nav">
          <button
            className="nav-btn"
            onClick={prev}
            disabled={current === 0}
            aria-label="Previous project"
          >
            &#8592;
          </button>

          <div className="carousel-dots">
            {projects.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === current ? 'dot-active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Go to project ${i + 1}`}
              />
            ))}
          </div>

          <button
            className="nav-btn"
            onClick={next}
            disabled={current === projects.length - 1}
            aria-label="Next project"
          >
            &#8594;
          </button>
        </div>

        <p className="carousel-counter">
          {current + 1} / {projects.length}
        </p>
      </div>
    </section>
  );
};

export default ProjectGrid;