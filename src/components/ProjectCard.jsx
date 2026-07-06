import { FaGithub, FaExternalLinkAlt, FaRobot, FaBolt, FaChartLine, FaCode } from 'react-icons/fa';

const ProjectCard = ({ project }) => {
  const getBadgeIcon = (category) => {
    switch (category?.toLowerCase()) {
      case 'ai':
      case 'machine learning':
        return <FaRobot title="AI Project" />;
      case 'real-time':
      case 'fastapi':
        return <FaBolt title="Real-Time / High Performance" />;
      case 'productivity':
      case 'tool':
        return <FaChartLine title="Productivity" />;
      default:
        return <FaCode title="Software Project" />;
    }
  };

  return (
    <div className="project-card">
      <div className="project-image">
        <img src={project.image} alt={project.title} />
        <div className="project-badge">
          {getBadgeIcon(project.category)}
        </div>
      </div>

      <div className="project-content">
        <h3>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>

        {project.achievement && (
          <div className="achievement">
            <strong>Key Achievement:</strong> {project.achievement}
          </div>
        )}

        <div className="features">
          <strong>Key Features:</strong>
          <ul>
            {project.features?.slice(0, 3).map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="tech-stack">
          {project.tech?.slice(0, 6).map(tech => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
          {project.tech?.length > 6 && (
            <span className="tech-tag">+{project.tech.length - 6} more</span>
          )}
        </div>

        <div className="project-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="repo-link">
              <FaGithub /> Code
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="demo-link">
              <FaExternalLinkAlt /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;