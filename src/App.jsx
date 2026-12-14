
import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app">
      <nav className="navbar">
        <a href="#" className="brand">
          <img src={viteLogo} alt="" />
          <span>Vite<span className="accent">.</span></span>
        </a>
        <span className="nav-label">REACT STARTER</span>
        <a href="https://github.com/vitejs/vite" target="_blank" rel="noreferrer" className="nav-link">
          GitHub ↗
        </a>
      </nav>

      <section id="center">
        <div className="hero">
          <div className="hero-glow"></div>
          <img src={heroImg} className="base" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>

        <div className="hero-content">
          <span className="eyebrow">✦ YOUR NEXT PROJECT STARTS HERE</span>
          <h1>
            Build something
            <br />
            <span className="gradient-text">extraordinary.</span>
          </h1>
          <p>
            A modern development environment designed
            to help you create, experiment and build
            amazing things.
          </p>

          <div className="hero-actions">
            <a href="#next-steps" className="primary-btn">
              Get started <span>↗</span>
            </a>
            <a href="https://react.dev/" target="_blank" rel="noreferrer" className="secondary-btn">
              Explore React
            </a>
          </div>

          <button
            type="button"
            className="counter"
            onClick={() => setCount(count + 1)}
          >
            <span>Interactive counter</span>
            <strong>{count}</strong>
            <span>+</span>
          </button>
        </div>
      </section>

      <section id="next-steps">
        <div className="section-heading">
          <span className="eyebrow">EXPLORE THE ECOSYSTEM</span>
          <h2>Everything you need<span className="accent">.</span></h2>
          <p>Resources to help you move from idea to reality.</p>
        </div>

        <div className="cards">
          <article className="info-card" id="docs">
            <div className="card-icon">⌘</div>
            <span className="card-tag">01 / LEARN</span>
            <h2>Documentation</h2>
            <p>Everything you need to understand the tools and build better applications.</p>
            <a href="https://vite.dev/" target="_blank" rel="noreferrer">
              Explore Vite <span>↗</span>
            </a>
            <a href="https://react.dev/" target="_blank" rel="noreferrer">
              Learn React <span>↗</span>
            </a>
          </article>

          <article className="info-card" id="social">
            <div className="card-icon">◎</div>
            <span className="card-tag">02 / CONNECT</span>
            <h2>Community</h2>
            <p>Connect with developers, share ideas and discover what's possible.</p>
            <a href="https://github.com/vitejs/vite" target="_blank" rel="noreferrer">
              GitHub <span>↗</span>
            </a>
            <a href="https://chat.vite.dev/" target="_blank" rel="noreferrer">
              Discord <span>↗</span>
            </a>
          </article>
        </div>
      </section>

      <footer>
        <span>DESIGNED TO BUILD SOMETHING GREAT.</span>
        <span>POWERED BY REACT + VITE © 2026</span>
      </footer>
    </main>
  )
}

export default App
