
function MyExperience() {
  const coreSkills = ['HTML5', 'CSS3', 'JavaScript', 'React.js'];
  const learningSkills = ['Flutter', 'Python'];

  return (
    <div className="my-experience-section">
      <h1>My Experience</h1>
      
      <div className="experience-grid">
        <div className="experience-card">
          <div className="card-header">
            <span className="status-badge active">Current Focus</span>
            <h3>Web Developer & Frontend Engineer</h3>
          </div>
          
          <div className="skills-tags">
            {coreSkills.map((skill, index) => (
              <span key={index} className="tag">{skill}</span>
            ))}
          </div>

          <p className="card-description">
            I design and build clean, responsive, and user-friendly web experiences. 
            With a strong foundation in modern component-based frameworks, I focus on 
            turning complex visual concepts into functional, highly optimized code.
          </p>

          <ul className="experience-list">
            <li><strong>Responsive Design:</strong> Creating seamless layouts that adapt perfectly to mobile, tablet, and desktop screens.</li>
            <li><strong>Clean Code Architecture:</strong> Writing maintainable, semantic code focused on accessibility and web performance.</li>
          </ul>
        </div>

        {/* Continuous Learning Card */}
        <div className="experience-card learning-card">
          <div className="card-header">
            <span className="status-badge upcoming">Expanding Toolkit</span>
            <h3>Continuous Development</h3>
          </div>

          <div className="skills-tags">
            {learningSkills.map((skill, index) => (
              <span key={index} className="tag learning-tag">{skill}</span>
            ))}
          </div>

          <p className="card-description">
            To stay ahead of industry trends and broaden my technical capabilities, 
            I am actively expanding my toolkit into cross-platform mobile frameworks 
            and server-side scripting.
          </p>

          <ul className="experience-list">
            <li><strong>Mobile Apps (Flutter):</strong> Learning to build natively compiled, high-performance applications for iOS and Android from a single codebase.</li>
            <li><strong>Backend & Scripting (Python):</strong> Developing a strong understanding of foundational backend logic, automation, and data handling.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default MyExperience;
