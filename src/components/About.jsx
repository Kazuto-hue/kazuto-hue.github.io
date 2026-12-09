import { experience, skills } from '../data.js'

export function Experience() {
  return (
    <section id="experience" className="experience section-pad dark">
      <div className="wrap">
        <h2 className="h2 reveal">Leading teams,<br /><span className="muted">running events.</span></h2>
        <div className="cards3">
          {experience.map((e, i) => (
            <article key={e.title} className={`card reveal${i ? ` s${i}` : ''}`}>
              <div className="card-meta mono">{e.meta}</div>
              <h3>{e.title}</h3>
              <p>{e.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="skills section-pad">
      <div className="wrap">
        {skills.map((s, i) => (
          <div key={s.group} className="skill reveal" style={{ animationDelay: `${i * 0.12}s` }}>
            <div className="skill-group mono">{s.group}</div>
            <div className="skill-items">{s.items}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
