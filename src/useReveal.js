import { useEffect } from 'react'

// Fades .reveal elements in every time they enter the viewport, in both
// scroll directions: from below when scrolling down, from above (.dn)
// when scrolling back up. Elements reset once they leave the screen.
export default function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let raf = 0

    const check = () => {
      const h = window.innerHeight
      document.querySelectorAll('.reveal').forEach((el) => {
        if (reduce) { el.classList.add('in'); return }
        const r = el.getBoundingClientRect()
        const shown = el.classList.contains('in')
        if (!shown && r.top < h * 0.94 && r.bottom > h * 0.06) {
          el.classList.toggle('dn', r.top < h * 0.3)
          el.classList.add('in')
        } else if (shown && (r.bottom < 0 || r.top > h)) {
          el.classList.remove('in', 'dn')
        }
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; check() })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    const timer = setInterval(check, 500)
    check()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      clearInterval(timer)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
}
