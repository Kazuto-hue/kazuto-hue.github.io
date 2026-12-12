// All the content of the site lives here, so updating the portfolio
// rarely means touching a component.

export const profile = {
  name: 'Raju Giri',
  nickname: 'Rei Izumi',
  role: 'Full-stack Software Engineer',
  location: 'Bengaluru',
  email: 'rajugiri0292@gmail.com',
  links: {
    github: 'https://github.com/kazuto-hue',
    linkedin: 'https://www.linkedin.com/in/raju-giri-a7bb80290/',
    youtube: 'https://www.youtube.com/@Reiizumi_V',
  },
}

// Web3Forms access keys are designed to be public.
export const WEB3FORMS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || '671d3232-1830-4bf1-85b8-b1ede32f6cfe'

export const stats = [
  { value: '1st', label: 'InnovateX 4.0, an international tech fest at Presidency University, out of 30 teams. Judges picked SwyftPay for its idea of AI agents handling subscription payments, and for our presentation.' },
  { value: '92', label: 'automated tests across 9 suites, 19 of them on spend policy. 7 make real payments on Algorand TestNet.' },
  { value: '150+', label: 'participants at Circuit Craft 2025, a 14-hour hackathon I organised and found sponsors for.' },
  { value: '2', label: 'projects live today: ResuMate and this portfolio. Try them yourself.' },
]

export const ticker = [
  'TypeScript', 'React', 'Node.js', 'Python', 'Express', 'C++', 'Java',
  'Algorand', 'Vite', 'Git', 'Linux', 'Unreal Engine 5', 'Unity',
]

export const experience = [
  {
    meta: '01 · Oct 2023 – Nov 2025',
    title: 'Design and Content Lead, </DevBraze> Club',
    body: "Organised Circuit Craft 2025, a 14-hour hackathon for 150+ participants across parallel tracks. Secured corporate sponsors, handled sponsor communications and on-day deliverables, and directed the club's visual identity.",
  },
  {
    meta: '02 · Annual',
    title: 'Organising Committee, REVA University Hackathon',
    body: 'Coordinated scheduling, judging logistics and participant communication for 200+ registrants.',
  },
  {
    meta: '03 · Expected 2027',
    title: 'B.Tech, Robotics and Automation',
    body: 'REVA University, Bengaluru. Focus on OOP, data structures and algorithms, sensor integration and AI/ML.',
  },
]

export const skills = [
  { group: 'Languages', items: 'TypeScript, JavaScript, Python, C++, Java' },
  { group: 'Web', items: 'React, Node.js, Express, HTML5, CSS3, Vite' },
  { group: 'Blockchain / Web3', items: 'Algorand SDK, x402 HTTP payments, ESM module design' },
  { group: 'Tools & concepts', items: 'Git, Linux CLI, Unreal Engine 5, Unity, OOP, DSA, sensor integration' },
]
