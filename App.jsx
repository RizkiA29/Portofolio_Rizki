import './App.css'
import { useState } from 'react'
import heroImg from './assets/Screenshot 2025-02-26 154354.png'

// load certificate images placed in `src/assets/certs/` (supported extensions: png,jpg,jpeg,webp)
const _certModules = import.meta.glob('./assets/certs/*.{png,jpg,jpeg,webp,svg}', { eager: true })
const certs = Object.keys(_certModules).map(k => {
  const m = _certModules[k]
  return (m && m.default) ? m.default : m
})

// load project images placed in `src/assets/projects/` (supported extensions: png,jpg,jpeg,webp,svg)
const _projModules = import.meta.glob('./assets/projects/*.{png,jpg,jpeg,webp,svg}', { eager: true })
const projectImgs = Object.keys(_projModules).sort().map(k => {
  const m = _projModules[k]
  return (m && m.default) ? m.default : m
})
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
  const [activeTab, setActiveTab] = useState('projects')
  const [preview, setPreview] = useState({ open: false, title: '', img: '' })

  const projects = [
    {title: 'Make-up Catalog', tags:['React'], repo: 'https://github.com/RizkiA29/Make-Up-Catalog', img: projectImgs[1] || heroImg}, 
    {title: 'Kepegawaian', tags:['Laravel'], repo: 'https://github.com/RizkiA29/Tugas-Laravel-Mandiri', img: projectImgs[2] || heroImg},
    {title: 'Platzi-fake-store', tags:['React'], repo: 'https://github.com/RizkiA29/Platzi-Fake-Store', img: projectImgs[0] || heroImg},
    {title: 'TIXID', tags:['Laravel','Bootstrap'], repo: 'https://github.com/RizkiA29/Tugas-TIXID-LARAVEL', img: projectImgs[3] || heroImg},
    {title: 'BE E-Commerce', tags:['Express.js','Node.js'], repo: 'https://github.com/RizkiA29/makeup-catalog', img: projectImgs[4] || heroImg},
    {title: 'FE E-Commerce', tags:['Flutter','Dart'], repo: 'https://github.com/RizkiA29/Tugas-Laravel-Mandiri', img: projectImgs[5] || heroImg},
  ]

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2>📁 My Works</h2>
        <div className="tabs">
          <button className={activeTab === 'projects' ? 'active' : ''} onClick={()=>setActiveTab('projects')}>My Projects</button>
          <button className={activeTab === 'certs' ? 'active' : ''} onClick={()=>setActiveTab('certs')}>My Certificates</button>
        </div>

        {activeTab === 'projects' && (
          <div className="grid projects-grid">
            {projects.map((p)=> (
              <article key={p.title} className="project-card">
                <div className="thumb" onClick={()=>setPreview({ open:true, title: p.title, img: p.img })} role="button" tabIndex={0}>
                  <img src={p.img} alt={p.title + ' preview'} />
                  <div className="badge">WEB</div>
                </div>
                <h3>{p.title}</h3>
                <p>A brief description for {p.title} demonstrating layout.</p>
                <div className="tags">{p.tags.map(t=> <span key={t} className="tag">{t}</span>)}</div>
                <div className="project-actions">
                  <a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer">View on GitHub</a>
                  <button className="btn" onClick={()=>setPreview({ open:true, title: p.title, img: p.img })}>Preview</button>
                </div>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'certs' && (
          <div>
            {certs.length === 0 ? (
              <div className="certs-placeholder">
                <p>Belum ada sertifikat untuk ditampilkan. Tambahkan gambar sertifikat ke folder <strong>src/assets/certs/</strong>.</p>
              </div>
            ) : (
              <div className="grid certs-grid">
                {certs.map((src, idx) => (
                  <article key={idx} className="cert-card">
                    <div className="cert-thumb" onClick={() => setPreview({ open: true, title: `Sertifikat ${idx+1}`, img: src })} role="button" tabIndex={0}>
                      <img src={src} alt={`Sertifikat ${idx+1}`} />
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {preview.open && (
          <div className="modal" onClick={()=>setPreview({ open:false, title:'', img:'' })}>
            <div className="modal-content" onClick={(e)=>e.stopPropagation()}>
              <button className="modal-close" onClick={()=>setPreview({ open:false, title:'', img:'' })}>×</button>
              <h3>{preview.title}</h3>
              <img src={preview.img} alt={preview.title} />
              <div style={{textAlign:'right', marginTop:12}}>
                <button className="btn" onClick={()=>setPreview({ open:false, title:'', img:'' })}>Close</button>
              </div>
            </div>
          </div>
        )}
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
          <a href="mailto:rijki101090@gmail.com" className="icon-item" aria-label="Email">📧</a>
          <a href="https://www.linkedin.com/in/muhammad-rizki-abdullah-0890a5331" className="icon-item" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v16H0zM7.5 8H12v2.2h.1c.7-1.3 2.4-2.6 4.9-2.6C22.1 7.6 24 10 24 14.1V24h-5v-8.8c0-2.1-.8-3.5-2.8-3.5-1.5 0-2.4 1-2.8 2-.1.3-.1.7-.1 1.1V24h-5V8z" />
            </svg>
          </a>
          <a href="https://github.com/RizkiA29" className="icon-item" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.26.82-.577 0-.285-.01-1.04-.016-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.73.083-.73 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.289-1.552 3.295-1.23 3.295-1.23.653 1.653.242 2.873.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.807 5.628-5.479 5.921.43.372.814 1.102.814 2.222 0 1.606-.014 2.898-.014 3.293 0 .319.216.694.825.576C20.565 22.092 24 17.592 24 12.297 24 5.67 18.627.297 12 .297z" />
            </svg>
          </a>
          <a href="https://wa.me/62895327012202" className="icon-item" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">💬</a>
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
