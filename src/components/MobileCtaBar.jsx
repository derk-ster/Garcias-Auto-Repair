import { useEffect, useState } from 'react'
import { BUSINESS } from '../constants'

/** Keeps primary actions visible on small screens after the user scrolls past the hero. */
export function MobileCtaBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (visible) root.classList.add('mobile-cta-visible')
    else root.classList.remove('mobile-cta-visible')
    return () => root.classList.remove('mobile-cta-visible')
  }, [visible])

  if (!visible) return null

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-secondary/10 bg-surface/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-soft-lg backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick actions"
    >
      <a
        href={`tel:${BUSINESS.phoneTel}`}
        className="flex-1 rounded-[10px] bg-accent py-3.5 text-center text-sm font-bold text-white shadow-soft transition active:scale-[0.98]"
      >
        Call {BUSINESS.phoneDisplay}
      </a>
      <a
        href="#quote"
        className="flex-1 rounded-[10px] border-2 border-primary/15 bg-white py-3.5 text-center text-sm font-bold text-primary transition active:scale-[0.98]"
      >
        Free quote
      </a>
    </div>
  )
}
