import { profile } from '../data.js'
import { Arrow } from './Icons.jsx'

const Chips = ({ items }) => (
  <div className="chips">{items.map((t) => <span key={t}>{t}</span>)}</div>
)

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

export default function Projects() {
  return (
    <section id="work" className="work section-pad">
      <div className="wrap">
        <div className="work-head">
          <h2 className="h2 reveal">Here's what I build,<br /><span className="muted">and the stack behind it.</span></h2>
          <a className="gh-link reveal s1" href={profile.links.github} target="_blank" rel="noopener">All code on GitHub <Arrow /></a>
        </div>

        <div className="bento">
          {/* 01 SwyftPay */}
          <article className="pc feature reveal">
            <div className="feature-glow" aria-hidden="true" />
            <div className="pc-top" style={{ position: 'relative' }}>
              <span className="pc-meta mono">01 · 2025</span>
              <span className="badge mono">★ Agent-X Hackathon winner</span>
            </div>
            <div className="feature-body">
              <div className="feature-text">
                <h3 className="big">SwyftPay — agentic payment infrastructure</h3>
                <p style={{ fontSize: 16 }}>An SDK that lets autonomous AI agents settle HTTP 402 payment challenges on Algorand, with per-agent budgets, spend policies, audit logs and a React dashboard.</p>
                <div className="feature-stats">
                  <div><strong>92</strong><span>passing tests on TestNet</span></div>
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
            <div style={{ position: 'relative' }}>
              <Chips items={['TypeScript', 'Node.js', 'Algorand SDK', 'React', 'x402', 'LangChain / OpenAI / AutoGPT']} />
            </div>
          </article>

          {/* 02 AI Resume Analyzer */}
          <article className="pc w380 reveal s1">
            <div className="pc-top">
              <span className="pc-meta mono">02 · AI / ML · Nov 2025 – now</span>
              <a className="badge-dark mono" href="https://puter.com/app/izumi-resumate-1" target="_blank" rel="noopener">Live app <Arrow /></a>
            </div>
            <div className="big-num" style={{ fontSize: 'clamp(52px, 5vw, 76px)' }}>ResuMate</div>
            <div className="big-num-note">ATS score plus feedback matched to the job</div>
            <h3>AI Resume Analyzer</h3>
            <p className="grow">Upload a resume and the job you want, and Claude scores it for ATS, tone, content, structure and skills, with tips to fix each one. Every analysis is saved so you can track your applications.</p>
            <Chips items={['React', 'TypeScript', 'Puter.js', 'Claude AI']} />
          </article>

          {/* 03 SmartCart */}
          <article className="pc w360 reveal">
            <div className="pc-top">
              <span className="pc-meta mono">03 · Full-stack + IoT</span>
              <span className="status mono"><span className="dot live" />In progress</span>
            </div>
            <h3 className="mid">SmartCart — a smart shopping trolley</h3>
            <p>A touchscreen web app that scans products, maps the store and takes payments, running on the cart.</p>
            <ul className="pipeline">
              <li><span className="mono">in</span>Camera barcode scan</li>
              <li><span className="mono">→</span>ROS 2 on Jetson Nano</li>
              <li><span className="mono">→</span>SLAM map + touchscreen UI</li>
              <li className="out"><span className="mono">out</span>Crypto → UPI pay via Kizuna</li>
            </ul>
            <Chips items={['Python', 'ROS 2', 'Jetson Nano', 'Figma']} />
          </article>

          {/* 04 Game dev */}
          <article className="pc w360 is-dark reveal s1">
            <span className="pc-meta mono">04 · Ongoing</span>
            <div className="big-num" style={{ color: 'var(--accent)' }}>UE5</div>
            <h3>Independent game dev</h3>
            <p className="grow">2D and 3D games in Unreal Engine 5 and Unity, with strict OOP for character logic, physics and state machines.</p>
            <Chips items={['Unreal Engine 5', 'Unity', 'C++', 'C#']} />
          </article>

          {/* 05 Pet Bot car */}
          <article className="pc w360 reveal s2">
            <span className="pc-meta mono">05 · Embedded · 2023</span>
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
