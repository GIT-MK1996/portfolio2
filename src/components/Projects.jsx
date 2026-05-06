import projects from "../data/projects";

export default function Projects() {
  return (
    <div className="section" id="projecten">
      <p className="section-label">Portfolio</p>
      <h2>Projecten</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-icon">{project.icon}</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.link
              ? <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">Bekijk op GitHub →</a>
              : <span className="project-no-link">Binnenkort online</span>
            },
            <div>
            {project.host 
              ? <a href={project.host} target="_blank" rel="noopener noreferrer" className="project-link">Bekijk live →</a>
              : <span className="project-no-link">Binnenkort online</span>
            } 
            </div>
            
          </div>
        ))}
      </div>
    </div>
  );
}