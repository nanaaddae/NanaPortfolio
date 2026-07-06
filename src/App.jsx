import ProjectGrid from './components/ProjectGrid'
import TechStack from './components/TechStack'
import './App.css'

function App() {
  return (
    <div className="App">
      <header className="header hero-layout">
        <div className="hero-text">
          <span className="greeting-tag">Hi, my name is</span>
          <h1>Nana Addae</h1>
          <p className="subtitle">
            I am a software developer with a background in Computer Science and a passion for building solutions that matter. 
            My journey started with a curiosity for how systems work, leading me through <span className="lang-highlight">C++, Java, and Python</span>.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="cta-btn primary-btn">View My Work</a>
            <a href="mailto:nana_addae@yahoo.com" className="cta-btn secondary-btn">Get In Touch</a>
          </div>
        </div>
      </header>
      
      {/* Main Sections */}
      <main>
        <section id="projects">
          <ProjectGrid />
        </section>
        
        <section id="skills" className="tech-stack-section">
          <TechStack />
        </section>
      </main>
      
      {/* Cleaned Up Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-info">
            <p>Built with React + Vite • Deployed on GitHub Pages</p>
            <p>© {new Date().getFullYear()} • Nana Addae</p>
          </div>
          
          <div className="footer-contact">
            <a href="mailto:nana_addae@yahoo.com">📧 Email</a>
            <a href="https://github.com/nanaaddae" target="_blank" rel="noopener noreferrer">🐙 GitHub</a>
            <a href="https://linkedin.com/in/nana-addae-4152781b2" target="_blank" rel="noopener noreferrer">💼 LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App