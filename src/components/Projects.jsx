import { useState } from 'react'
import { profile } from '../data.js'
import { Arrow } from './Icons.jsx'

const Chips = ({ items }) => (
  <div className="chips">{items.map((t) => <span key={t}>{t}</span>)}</div>
)

const STATUS = {
  shipped: 'Shipped',
  live: 'Shipped · live',
  progress: 'In progress',
  ongoing: 'Ongoing',
  done: 'Completed · 2023',
}
const STATUS_KIND = { shipped: 'ship', live: 'ship', done: 'ship', progress: 'prog', ongoing: 'prog' }

function Status({ is }) {
  return <span className={`status-badge st-${STATUS_KIND[is]} mono`}><span className="st-dot" />{STATUS[is]}</span>
}

// "How it works" toggle + the three detail panels it reveals.
function Details({ id, panels }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        className="toggle mono"
        aria-expanded={open}
        aria-controls={`${id}-details`}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Hide details' : 'How it works'} <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div id={`${id}-details`} className="details">
          {panels.map((p) => (
            <div key={p.title} className="detail">
              <div className="detail-title mono">{p.title}</div>
              {p.body}
            </div>
          ))}
        </div>
      )}
    </>
  )
}

const BOT_PATH = 'M12 90 C50 90 60 30 100 30 S160 100 196 92 S248 32 268 40'
const Obstacle = ({ x, y }) => <rect x={x - 9} y={y - 9} width="18" height="18" rx="4" fill="#D9D5CC" />

function RobotCar() {
  return (
    <div className="bot-stage" aria-hidden="true">
      <svg width="280" height="120" viewBox="0 0 280 120" fill="none">
        <path d={BOT_PATH} stroke="#C9C5BB" strokeWidth="1.5" strokeDasharray="4 6" />
        <Obstacle x={60} y={86} /><Obstacle x={150} y={24} /><Obstacle x={232} y={96} />
        <circle cx="12" cy="90" r="4" fill="#C9C5BB" />
        <circle cx="268" cy="40" r="5" stroke="#111114" strokeWidth="1.5" />
      </svg>
      <div className="bot">
        <span className="wheel" style={{ left: 3, top: -3 }} /><span className="wheel" style={{ left: 16, top: -3 }} />
        <span className="wheel" style={{ left: 3, bottom: -3 }} /><span className="wheel" style={{ left: 16, bottom: -3 }} />
        <span className="cone" />
        <span className="eye" />
      </div>
      <div className="voice mono">
        <span className="bars"><span /><span /><span /><span /></span>"go forward"
      </div>
    </div>
  )
}

const swyftPanels = [
  {
    title: 'Architecture',
    body: (
      <>
        <ol>
          <li>Client wraps <code>fetch</code>; a 402 reply is parsed as an x402 challenge</li>
          <li>Spend policy checks the amount, host and per-agent budget</li>
          <li>Signer pays on Algorand with the agent's derived wallet</li>
          <li>Request is retried with the transaction as proof</li>
          <li>Every step is written to a JSON Lines audit log</li>
        </ol>
        <div className="detail-meta mono">client · policy · signer · retry · cache · trust · logger · adapters · cli</div>
      </>
    ),
  },
  {
    title: 'Key challenge',
    body: (
      <>
        <p>An agent holding a wallet can drain it. So nothing is signed until the spend policy approves it, budgets are tracked per agent, and a loop guard stops it paying twice for the same failing request.</p>
        <div className="detail-title mono">How it's tested</div>
        <p>92 Vitest tests in 9 suites. 85 run offline; 7 integration tests make real payments on Algorand TestNet.</p>
      </>
    ),
  },
  {
    title: 'My role',
    body: (
      <>
        <p>I built the UI and owned testing and debugging across the whole project, including running real payments on Algorand TestNet.</p>
        <p>One of a team of 4.</p>
      </>
    ),
  },
]

const resuPanels = [
  {
    title: 'Architecture',
    body: (
      <>
        <ol>
          <li>PDF is uploaded to the user's Puter cloud storage</li>
          <li>pdf.js renders the first page as an image for the preview</li>
          <li>Claude 3.7 Sonnet (through Puter) reads the resume against the job description</li>
          <li>Feedback comes back as JSON and is saved to Puter's key-value store</li>
        </ol>
        <div className="detail-meta mono">React Router 7 · TypeScript · Tailwind 4 · Zustand · Puter.js</div>
      </>
    ),
  },
  {
    title: 'Key challenge',
    body: <p>LLM output has to be reliable enough to draw gauges from. The prompt pins an exact JSON schema (overall score plus 5 categories) and forbids any other text, so the UI renders scores directly.</p>,
  },
  {
    title: 'My role',
    body: <p>Solo project. I built it end to end: the UI, the upload flow, and the prompt and JSON schema behind the scores.</p>,
  },
]

export default function Projects() {
  return (
    <section id="work" className="work section-pad">
      <div className="wrap">
        <div className="work-head">
          <h2 className="h2 reveal">Here's what I build,<br /><span className="muted">and how it works.</span></h2>
          <a className="gh-link reveal s1" href={profile.links.github} target="_blank" rel="noopener">All code on GitHub <Arrow /></a>
        </div>

        <div className="bento">
          {/* 01 SwyftPay */}
          <article className="pc feature reveal">
            <div className="feature-glow" aria-hidden="true" />
            <div className="pc-top" style={{ position: 'relative' }}>
              <span className="pc-meta mono">01 · 2026 · Agent-X · team of 4</span>
              <div className="badges">
                <Status is="shipped" />
                <span className="badge mono">★ InnovateX 4.0 winner</span>
              </div>
            </div>
            <div className="feature-body">
              <div className="feature-text">
                <h3 className="big">SwyftPay — agentic payment infrastructure</h3>
                <p style={{ fontSize: 16 }}>An SDK that lets autonomous AI agents settle HTTP 402 payment challenges on Algorand, with per-agent budgets, spend policies, audit logs and a React dashboard.</p>
                <div className="feature-stats">
                  <div><strong>92</strong><span>automated tests</span></div>
                  <div><strong>3</strong><span>agent adapters</span></div>
                </div>
              </div>
              <div className="terminal mono" aria-label="Example SwyftPay CLI run">
                <div className="dots" aria-hidden="true"><span /><span /><span /></div>
                <div className="tl"><span style={{ color: 'var(--accent)' }}>$</span> npx swyftpay fetch &lt;url&gt;</div>
                <div className="tl dim">← 402 Payment Required</div>
                <div className="tl">✓ spend policy: within budget</div>
                <div className="tl">✓ payment signed on Algorand</div>
                <div className="tl acc">← 200 OK · logged to audit.jsonl</div>
              </div>
            </div>
            <div className="pc-foot" style={{ position: 'relative' }}>
              <Chips items={['TypeScript', 'Node.js', 'Algorand SDK', 'React', 'x402', 'Vitest']} />
              <Details id="swyftpay" panels={swyftPanels} />
            </div>
          </article>

          {/* 02 ResuMate */}
          <article className="pc w380 reveal s1">
            <div className="pc-top">
              <span className="pc-meta mono">02 · AI · solo project</span>
              <div className="badges">
                <Status is="live" />
                <a className="badge-dark mono" href="https://puter.com/app/izumi-resumate-1" target="_blank" rel="noopener">Live app <Arrow /></a>
              </div>
            </div>
            <div className="big-num" style={{ fontSize: 'clamp(52px, 5vw, 76px)' }}>ResuMate</div>
            <div className="big-num-note">ATS score plus feedback matched to the job</div>
            <h3>AI Resume Analyzer</h3>
            <p className="grow">Upload a resume and the job you want, and Claude scores it for ATS, tone, content, structure and skills, with tips to fix each one. Every analysis is saved so you can track your applications.</p>
            <Chips items={['React', 'TypeScript', 'Puter.js', 'Claude AI']} />
            <Details id="resumate" panels={resuPanels} />
          </article>

          {/* 03 SmartCart */}
          <article className="pc w360 reveal">
            <div className="pc-top">
              <span className="pc-meta mono">03 · Full-stack + IoT</span>
              <Status is="progress" />
            </div>
            <h3 className="mid">SmartCart — a smart shopping trolley</h3>
            <p>A touchscreen web app that scans products, maps the store and takes payments, running on the cart.</p>
            <ul className="progress-list">
              <li className="done"><span className="pl-label mono">Done</span>Camera barcode scanning + product database (Python)</li>
              <li className="prog"><span className="pl-label mono">In progress</span>Touchscreen web app from the Figma design</li>
              <li className="prog"><span className="pl-label mono">In progress</span>Crypto → UPI payments via Kizuna</li>
              <li className="plan"><span className="pl-label mono">Planned</span>In-store navigation with a SLAM map on the Jetson Nano (ROS 2)</li>
            </ul>
            <Chips items={['Python', 'ROS 2', 'Jetson Nano', 'Figma']} />
          </article>

          {/* 04 Game dev */}
          <article className="pc w360 is-dark reveal s1">
            <div className="pc-top">
              <span className="pc-meta mono">04 · Games</span>
              <Status is="ongoing" />
            </div>
            <div className="big-num" style={{ color: 'var(--accent)' }}>UE5</div>
            <h3>Independent game dev</h3>
            <p className="grow">2D and 3D games in Unreal Engine 5 and Unity, with strict OOP for character logic, physics and state machines.</p>
            <Chips items={['Unreal Engine 5', 'Unity', 'C++', 'C#']} />
          </article>

          {/* 05 Pet Bot car */}
          <article className="pc w360 reveal s2">
            <div className="pc-top">
              <span className="pc-meta mono">05 · Embedded</span>
              <Status is="done" />
            </div>
            <RobotCar />
            <h3>Autonomous Pet Bot car</h3>
            <p className="grow">A robot car that drives itself around obstacles with ultrasonic and IR sensors, or follows your voice commands. Real-time control in C++, demoed to 50+ attendees.</p>
            <Chips items={['C++', 'Ultrasonic / IR', 'Voice control', 'Embedded']} />
          </article>
        </div>
      </div>
    </section>
  )
}
