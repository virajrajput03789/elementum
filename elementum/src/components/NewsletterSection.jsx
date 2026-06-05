import { useEffect, useRef, useState } from 'react'

const NewsletterSection = () => {
  const ref = useRef(null)
  const [done, setDone] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible') }), { threshold: 0.12 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} style={{ background: '#D7EEDD', position: 'relative', overflow: 'hidden' }} className="pt-12 md:pt-20 lg:pt-[120px] px-4 sm:px-8 md:px-12 lg:px-20 xl:px-[8vw]">
      {/* Purple blob top-right */}
      <div className="float-slow hidden md:block" style={{
        position: 'absolute', top: 40, right: 80,
        width: 160, height: 200,
        background: '#934CEC',
        borderRadius: '60% 40% 55% 45% / 50% 55% 45% 50%',
        transform: 'rotate(120deg)',
        zIndex: 0
      }} />
      {/* Red SVG curves top area */}
      <div style={{ position: 'absolute', top: 0, left: '35%', pointerEvents: 'none', opacity: 0.6 }} className="hidden sm:block">
        <svg width="200" height="120" viewBox="0 0 200 120" fill="none">
          <path d="M0 80 Q60 20 130 60 Q170 80 200 30" stroke="#FF6D6D" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <path d="M30 100 Q90 40 160 80 Q200 100 230 50" stroke="#FF6D6D" strokeWidth="3" fill="none" strokeLinecap="round"/>
        </svg>
      </div>

      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div className="fade-up">
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 'clamp(32px, 6vw, 100px)', lineHeight: 1.15, color: '#000' }}>
            Subscribe to<br/>our newsletter
          </h2>
          <p style={{ marginTop: 24, fontFamily: "'Satoshi','DM Sans',sans-serif", fontSize: 'clamp(16px,1.4vw,24px)', lineHeight: 1.5, color: '#000' }}>
            To make your stay special and even more memorable
          </p>
          <div style={{ marginTop: 48, marginBottom: 80 }}>
            <button
              onClick={() => { setDone(true); setTimeout(()=>setDone(false),2500) }}
              style={{
                background: done ? '#333' : '#000',
                color: '#fff',
                border: 'none',
                borderRadius: 100,
                fontFamily: "'Satoshi','DM Sans',sans-serif",
                fontWeight: 700,
                fontSize: 20,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                letterSpacing: '0.01em'
              }}
              className="w-full sm:w-[233px] h-[60px] md:h-[72px]"
              onMouseEnter={e => { if(!done) e.currentTarget.style.transform='scale(1.05)' }}
              onMouseLeave={e => e.currentTarget.style.transform='scale(1)'}
            >
              {done ? '✓ Subscribed!' : 'Subscribe Now'}
            </button>
          </div>
        </div>
      </div>

      {/* Divider line */}
      <div style={{ borderTop: '1px solid #000', maxWidth: 1300, margin: '0 auto' }} />
    </section>
  )
}
export default NewsletterSection
