import { useEffect, useRef, useState } from 'react'
import { profile, WEB3FORMS_KEY } from '../data.js'
import { Arrow, Close } from './Icons.jsx'

const YEAR = new Date().getFullYear()
const MAILTO = `mailto:${profile.email}?subject=${encodeURIComponent('Hi Raju — from your portfolio')}`

const MESSAGES = {
  idle: ['I usually reply within a day or two.', '#8A8A92'],
  sending: ['Sending…', '#8A8A92'],
  ok: ["Thanks! Your message is on its way. I'll get back to you soon.", '#4ADE80'],
  err: ["Couldn't send right now. Try again, or use your email app below.", '#F59E8B'],
}

function ContactModal({ onClose }) {
  const [status, setStatus] = useState('idle')
  const nameRef = useRef(null)

  useEffect(() => {
    nameRef.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data.botcheck) return
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: 'New message from your portfolio',
          from_name: 'Portfolio contact form',
          name: data.name,
          email: data.email,
          message: data.message,
        }),
      })
      const out = await res.json()
      if (out.success) {
        form.reset()
        setStatus('ok')
      } else {
        setStatus('err')
      }
    } catch {
      setStatus('err')
    }
  }

  const [text, color] = MESSAGES[status]

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="cf-title">
      <button type="button" className="modal-backdrop" onClick={onClose} aria-label="Close" tabIndex={-1} />
      <div className="panel">
        <div className="panel-head">
          <div>
            <h3 id="cf-title">Send me a message</h3>
            <span>It goes straight to my inbox.</span>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close"><Close /></button>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="field">
              <label htmlFor="cf-name">Name</label>
              <input ref={nameRef} id="cf-name" name="name" type="text" required autoComplete="name" placeholder="Your name" />
            </div>
            <div className="field">
              <label htmlFor="cf-email">Email</label>
              <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="cf-msg">Message</label>
            <textarea id="cf-msg" name="message" required rows={5} placeholder="Hi Raju, we have a role you might like..." />
          </div>
          <input type="checkbox" name="botcheck" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className="form-foot">
            <span className="form-status" role="status" aria-live="polite" style={{ color }}>{text}</span>
            <button className="btn btn-lg" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending' : 'Send message'} <Arrow />
            </button>
          </div>
        </form>

        <p className="panel-foot">Prefer your own email app? <a href={MAILTO}>Open it here</a></p>
      </div>
    </div>
  )
}

export default function Contact({ open, onOpen, onClose }) {
  return (
    <section id="contact" className="contact section-pad">
      <div className="contact-glow" aria-hidden="true" />
      <div className="wrap contact-inner">
        <h2 className="reveal">Let's build something.</h2>
        <p className="contact-sub reveal s1">Open to Software Engineering roles and internships.</p>
        <button type="button" className="btn btn-xl reveal s2" onClick={onOpen}>{profile.email} <Arrow /></button>
        <div className="socials reveal s3">
          <a href={profile.links.github} target="_blank" rel="noopener">GitHub</a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <a href={profile.links.youtube} target="_blank" rel="noopener">YouTube</a>
        </div>
      </div>
      <footer className="wrap footer mono">
        <span>© {YEAR} {profile.name}</span>
        <span>{profile.location}, India</span>
      </footer>
      {open && <ContactModal onClose={onClose} />}
    </section>
  )
}
