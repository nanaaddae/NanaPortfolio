import { 
  FaJava, FaPython, FaReact, FaNodeJs, FaAws, 
  FaDatabase, FaDocker, FaGitAlt, FaLinux, 
  FaServer, FaCode, FaCloud 
} from 'react-icons/fa';
import { 
  SiSpringboot, SiDjango, SiDotnet, SiPostgresql, 
  SiMongodb, SiKubernetes, SiJenkins,
  SiCplusplus, SiTypescript, SiJavascript,
  SiFastapi, SiTailwindcss, SiBootstrap,
  SiMysql, SiSqlite

} from 'react-icons/si';

const TechStack = () => {
  const technologies = [
    // Languages
    { name: 'Java', icon: <FaJava />, color: '#007396' },
    { name: 'Python', icon: <FaPython />, color: '#3776AB' },
    { name: 'C++', icon: <SiCplusplus />, color: '#00599C' },
    { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
    { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },
    { name: 'C#', icon: <span style={{ color: '#239120', fontWeight: 'bold' }}>C#</span>, color: '#239120' },
    // Backend Frameworks
    { name: 'Spring Boot', icon: <SiSpringboot />, color: '#6DB33F' },
    { name: '.NET', icon: <SiDotnet />, color: '#512BD4' },
    { name: 'Django', icon: <SiDjango />, color: '#092E20' },
    { name: 'FastAPI', icon: <SiFastapi />, color: '#009688' },
    { name: 'Node.js', icon: <FaNodeJs />, color: '#339933' },
    
    // Frontend
    { name: 'React', icon: <FaReact />, color: '#61DAFB' },
    { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
    { name: 'Bootstrap', icon: <SiBootstrap />, color: '#7952B3' },
    
    // Databases
    { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#4169E1' },
    { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
    { name: 'MySQL', icon: <SiMysql />, color: '#4479A1' },
    { name: 'SQLite', icon: <SiSqlite />, color: '#003B57' },
    
    // DevOps & Cloud
    { name: 'Docker', icon: <FaDocker />, color: '#2496ED' },
    { name: 'AWS', icon: <FaAws />, color: '#FF9900' },
    { name: 'Linux', icon: <FaLinux />, color: '#FCC624' },
    { name: 'Git', icon: <FaGitAlt />, color: '#F05032' },
    { name: 'Jenkins', icon: <SiJenkins />, color: '#D24939' },
  ];

  // Group by category
  const categories = {
    'Languages': technologies.filter(t => 
      ['Java', 'Python', 'C#', 'C++', 'JavaScript', 'TypeScript'].includes(t.name)
    ),
    'Backend Frameworks': technologies.filter(t => 
      ['Spring Boot', '.NET', 'Django', 'FastAPI', 'Node.js'].includes(t.name)
    ),
    'Frontend & UI': technologies.filter(t => 
      ['React', 'Tailwind CSS', 'Bootstrap'].includes(t.name)
    ),
    'Databases': technologies.filter(t => 
      ['PostgreSQL', 'MongoDB','SQLite','MySQL'].includes(t.name)
    ),
    'DevOps & Cloud': technologies.filter(t => 
      ['Docker', 'AWS', 'Linux', 'Git', 'Jenkins'].includes(t.name)
    ),
  };

  return (
    <section className="tech-stack-section">
      <h2>Tech Stack</h2>
      <p className="section-subtitle">Technologies I build with</p>
      
      {Object.entries(categories).map(([category, techs]) => (
        <div key={category} className="tech-category">
          <h3>{category}</h3>
          <div className="tech-grid">
            {techs.map(tech => (
              <div 
                key={tech.name} 
                className="tech-item"
                style={{ '--tech-color': tech.color }}
              >
                <div className="tech-icon">
                  {tech.icon}
                </div>
                <span className="tech-name">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
      
      <div className="tech-summary">
        <p>
          <strong>Specialties:</strong> Full-Stack Development, Backend Architecture, 
          REST APIs, Database Design, System Integration, Cloud Deployment
        </p>
        <p>
          <strong>Always Exploring:</strong> Cloud-Native Architecture, Microservices, 
          Performance Optimization, Scalable Systems
        </p>
      </div>
    </section>
  );
};

export default TechStack;
