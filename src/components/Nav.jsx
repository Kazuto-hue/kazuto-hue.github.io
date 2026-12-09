import { Star, Arrow } from './Icons.jsx'

export default function Nav({ onContact }) {
  return (
    <div className="nav-bar">
      <nav className="nav" aria-label="Main">
        <a href="#top" className="nav-logo"><Star />raju giri</a>
        <a href="#work" className="nav-link first">Work</a>
        <a href="#experience" className="nav-link">Experience</a>
        <a href="#skills" className="nav-link">Skills</a>
        <button type="button" className="btn" onClick={onContact}>Get in touch <Arrow /></button>
      </nav>
    </div>
  )
}
