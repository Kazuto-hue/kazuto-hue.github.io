import { profile, stats, ticker } from '../data.js'
import { Star, Arrow } from './Icons.jsx'

function PlayerCard() {
  return (
    <div className="card-col up d2">
      <div className="card-stage">
        <div className="chip mono c1"><Star size={12} />Agent-X Hackathon winner</div>
        <div className="chip mono c2"><span className="dot live" />92 tests passing</div>
        <div className="chip mono c3"><span style={{ color: 'var(--accent)' }}>&lt;/&gt;</span>TypeScript · React · Node</div>

        <div className="player float">
          <div className="bubble">Hey, I'm Raju. Welcome in.</div>
          <div className="tilt">
            <div className="grid-bg" aria-hidden="true" />
            <div className="orbit" aria-hidden="true"><span /></div>
            <div className="avatar">
              <img src="/avatar/base.webp" alt="Raju's VTuber avatar: silver-haired character with glasses, black coat and a blue gem earring" width="960" height="960" />
              <img className="eo" src="/avatar/eyes-open.webp" alt="" aria-hidden="true" />
              <img className="eh" src="/avatar/eyes-half.webp" alt="" aria-hidden="true" />
            </div>
            <div className="scan" aria-hidden="true" />
            <div className="hud mono">
              <span>PLAYER_01</span>
              <span><span className="dot live" />ONLINE</span>
            </div>
            <span className="corner l" aria-hidden="true" />
            <span className="corner r" aria-hidden="true" />
            <div className="plate">
              <div className="plate-head">
                <span className="plate-name">
                  <strong>{profile.name}</strong>
                  <small className="mono">aka {profile.nickname}</small>
                </span>
                <span className="plate-lv mono">LV. 4 · B.TECH</span>
              </div>
              <dl className="plate-stats mono" style={{ margin: 0 }}>
                <div><dt>CLASS</dt><dd>Full-stack Dev</dd></div>
                <div><dt>BASE</dt><dd>{profile.location}</dd></div>
                <div><dt>QUEST</dt><dd>SWE role</dd></div>
              </dl>
              <div className="xp-track" aria-hidden="true"><div className="xp" /></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const loop = [...ticker, ...ticker]
  return (
    <>
      <section id="top" className="hero section-pad">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap hero-row">
          <div className="hero-text">
            <div className="eyebrow mono up">{profile.role} · {profile.location}</div>
            <h1 className="up d1">I build developer tools and AI-powered web apps in TypeScript.</h1>
            <p className="hero-intro up d2">
              I ship working products in TypeScript, React, Node.js and Python, from SwyftPay, my team's
              payments SDK for AI agents that won Agent-X 2025 out of 30 teams, to ResuMate, an AI resume
              analyzer I built solo. Final-year B.Tech at REVA University, looking for Software
              Engineering roles.
            </p>
            <div className="hero-ctas up d3">
              <a href="#work" className="btn btn-lg">See my work <Arrow /></a>
              <a href={profile.links.github} target="_blank" rel="noopener" className="link-underline">GitHub: kazuto-hue</a>
            </div>
          </div>
          <PlayerCard />
        </div>

        <div className="wrap stats up d4">
          {stats.map((s, i) => (
            <div key={s.value} className={`stat reveal${i ? ` s${Math.min(i, 3)}` : ''}`}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="ticker reveal" aria-label="Tech I work with">
        <div className="track">
          {loop.map((t, i) => (
            <div key={i} className="tick" aria-hidden={i >= ticker.length}>{t}<Star size={12} /></div>
          ))}
        </div>
      </div>

      <section className="statement section-pad">
        <p className="reveal">
          <span className="w">I like building software that ships: </span>
          <span className="w hl">SDKs for AI agents</span>
          <span className="w w2"> and </span>
          <span className="w w2 hl">web apps people actually use</span>
          <span className="w w3">.</span>
        </p>
      </section>
    </>
  )
}
