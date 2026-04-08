import './App.css'
import heroImg from './assets/Screenshot 2025-02-26 154354.png'

function Header() {
  return (
    <header className="site-header">
      <div className="brand">Rizki<span className="dot">.</span></div>
      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contacts</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-inner">
        <div className="hero-text">
          <h1>Muhammad<br/>Rizki<br/>Abdullah</h1>
          <p className="lead">Hi! I'm Muhammad Rizki Abdullah, a Web Developer passionate about building modern web applications. Feel free to reach out via email or connect with me on LinkedIn and GitHub!</p>
          <a className="btn" href="#projects">Explore</a>
        </div>
        <div className="hero-image">
          <img src={heroImg} alt="Muhammad Rizki Abdullah"/>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2><span className="icon">👤</span> About Me</h2>
        <h1>Hello, I'm Muhammad Rizki Abdullah!</h1>
        <p className="about-text">I am a vocational high school student passionate about programming and web development. On the frontend, I work with HTML, CSS, and JavaScript to build clean and interactive interfaces. I am exploring modern frameworks such as React while learning TypeScript to write safer and maintainable code.</p>
      </div>
    </section>
  )
}

function Skills() {
  const techs = ['JavaScript','React','Laravel','Tailwind','Bootstrap','GitHub','Git','Postman']
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2>📚 My Tech Stacks</h2>
        <div className="grid tech-grid">
          {techs.map((t)=> (
            <div key={t} className="card">
              <strong>{t}</strong>
              <div className="muted">{t === 'React' ? 'Javascript Library' : t === 'JavaScript' ? 'Programming Language' : 'Framework'}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const projects = [
    {title: 'Make-up Catalog', tags:['React','Tailwind']},
    {title: 'Kepegawaian', tags:['Laravel','Bootstrap']},
  ]
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2>📁 My Works</h2>
        <div className="tabs">
          <button className="active">My Projects</button>
          <button>My Certificates</button>
        </div>
        <div className="grid projects-grid">
          {projects.map((p)=> (
            <article key={p.title} className="project-card">
              <div className="thumb"> <div className="badge">WEB</div></div>
              <h3>{p.title}</h3>
              <p>A brief description for {p.title} demonstrating layout.</p>
              <div className="tags">{p.tags.map(t=> <span key={t} className="tag">{t}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container center">
        <h2>Contacts</h2>
        <p className="muted">Nice to see you here!</p>
        <div className="icons">
          <div className="icon-item">📧</div>
          <div className="icon-item">in</div>
          <div className="icon-item">🐱</div>
        </div>
        <footer className="site-footer">© 2026 Muhammad Rizki Abdullah.</footer>
      </div>
    </section>
  )
}

export default function App(){
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}
