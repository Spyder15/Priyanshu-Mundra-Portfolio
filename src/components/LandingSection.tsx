import { withBase } from '../lib/base'
import { ActivityDeck } from './ActivityDeck'
import { useState } from 'react'
// Theme picker disabled for now; restore with the <ThemePicker /> line below.
// import { ThemePicker } from './ThemePicker'



type LandingSectionProps = {
  onNavigate: (path: string) => void
}

export function LandingSection({ onNavigate }: LandingSectionProps) {
  const [terminalOpen, setTerminalOpen] = useState(false)

  return (
    <section className="portfolio-section landing-section" id="home" aria-labelledby="landing-title">
      <header className="mac-menubar">
        <div className="mac-menu-left">
          <strong className="mac-apple" aria-hidden="true">●</strong>
          <strong>Priyanshu</strong>
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Window</span>
        </div>
        <div className="mac-menu-right">
          <span aria-hidden="true">◌</span>
          <span aria-hidden="true">⌁</span>
          <span>Mon Dec 7</span>
          <span>3:29 PM</span>
        </div>
      </header>

      <div className="desktop-stage">
        <div className="desktop-copy">
          <p className="desktop-eyebrow">PORTFOLIO • 2026</p>
          <h1 id="landing-title">Priyanshu<br /><em>Mundra</em></h1>
          <p>AI engineer, backend builder and curious human making useful things for the web.</p>
        </div>

        <div className="finder-window finder-window-main">
          <div className="finder-titlebar">
            <span className="window-lights" aria-hidden="true"><i /><i /><i /></span>
            <strong>Finder</strong>
            <span className="window-tools" aria-hidden="true">⌘⌕</span>
          </div>
          <div className="finder-content">
            <aside className="finder-sidebar">
              <span className="sidebar-heading">Favourites</span>
              <a className="is-selected" href="#home">⌂ <span>Home</span></a>
              <a href={withBase('/projects')} onClick={(event) => { event.preventDefault(); onNavigate('/projects') }}>▣ <span>Projects</span></a>
              <a href={withBase('/about')} onClick={(event) => { event.preventDefault(); onNavigate('/about') }}>◉ <span>About</span></a>
              <span className="sidebar-heading">Connect</span>
              <a href="https://github.com/Spyder15" target="_blank" rel="noreferrer">◌ <span>GitHub</span></a>
              <a href="https://www.linkedin.com/in/priyanshu-mundra" target="_blank" rel="noreferrer">in <span>LinkedIn</span></a>
            </aside>
            <div className="finder-main">
              <div className="finder-toolbar">
                <span>‹</span><span>›</span><small>Home</small><span>⌘⋯</span>
              </div>
              <div className="finder-profile">
                <div className="finder-avatar">
                  <img src={`${import.meta.env.BASE_URL}images/priyanshu-photo.jpg`} alt="" />
                </div>
                <div>
                  <p className="finder-label">Welcome to my corner of the internet</p>
                  <h2>Building calm systems<br /><em>for complex problems.</em></h2>
                  <p className="finder-description">I work across AI, backend engineering and Web3—turning messy ideas into products that are fast, clear and reliable.</p>
                  <div className="finder-actions">
                    <a href={withBase('/projects')} onClick={(event) => { event.preventDefault(); onNavigate('/projects') }}>View projects <span>↗</span></a>
                    <a href={`${import.meta.env.BASE_URL}Priyanshu_Mundra_Resume.pdf`} target="_blank" rel="noreferrer">Resume <span>↓</span></a>
                  </div>
                </div>
              </div>
              <div className="finder-status"><span /> Available for work <span className="status-detail">Last updated December 2026</span></div>
            </div>
          </div>
        </div>

        <div className="finder-window finder-window-activity">
          <div className="finder-titlebar">
            <span className="window-lights" aria-hidden="true"><i /><i /><i /></span>
            <strong>Activity</strong>
            <span className="window-tools" aria-hidden="true">⌁</span>
          </div>
          <div className="activity-focus"><ActivityDeck /></div>
        </div>

        {terminalOpen && (
          <div className="finder-window terminal-window">
            <div className="finder-titlebar">
              <span className="window-lights" aria-hidden="true"><i /><i /><i /></span>
              <strong>Terminal</strong>
              <button className="window-close-button" type="button" onClick={() => setTerminalOpen(false)} aria-label="Close terminal">×</button>
            </div>
            <div className="terminal-content" role="log" aria-label="Portfolio terminal">
              <p><span className="terminal-prompt">priyanshu@portfolio ~ %</span> whoami</p>
              <p className="terminal-output">Priyanshu Mundra — AI engineer &amp; backend systems builder</p>
              <p><span className="terminal-prompt">priyanshu@portfolio ~ %</span> skills</p>
              <p className="terminal-output">Python · TypeScript · LLMs · RAG · FastAPI · Docker · AWS</p>
              <p><span className="terminal-prompt">priyanshu@portfolio ~ %</span> <span className="terminal-caret">_</span></p>
            </div>
          </div>
        )}
      </div>

      <nav className="mac-dock" aria-label="Quick links">
        <a href="#home" aria-label="Home"><span>⌂</span><small>Home</small></a>
        <a href={withBase('/projects')} onClick={(event) => { event.preventDefault(); onNavigate('/projects') }} aria-label="Projects"><span>▣</span><small>Projects</small></a>
        <a href={withBase('/about')} onClick={(event) => { event.preventDefault(); onNavigate('/about') }} aria-label="About"><span>◎</span><small>About</small></a>
        <button type="button" onClick={() => setTerminalOpen((open) => !open)} aria-label="Terminal"><span>⌘</span><small>Terminal</small></button>
        <a href="mailto:mundrapriyanshu15@gmail.com" aria-label="Contact"><span>✉</span><small>Contact</small></a>
      </nav>
    </section>
  )
}
