const skills = ["React", "JavaScript", "HTML & CSS", "Bootstrap", "React Router", "Git & GitHub", "Vite", "REST APIs"];

export default function Skills() {
  return (
    <div className="section">
      <p className="section-label">Vaardigheden</p>
      <h2>Wat ik gebruik</h2>
      <div className="skills">
        {skills.map((skill) => (
          <span key={skill} className="skill-tag">{skill}</span>
        ))}
      </div>
    </div>
  );
}