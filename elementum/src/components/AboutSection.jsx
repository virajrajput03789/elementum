import { useEffect, useRef } from 'react'

const AboutSection = () => {
  const ref = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible') }), { threshold: 0.12 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} style={{ background: '#fff', overflow: 'hidden', position: 'relative' }} className="py-12 md:py-20 lg:py-[100px] px-4 sm:px-8 md:px-12 lg:px-20 xl:px-[8vw]">
      {/* Red wavy line decorative (right side) */}
      <div style={{ position: 'absolute', right: 0, bottom: 0, opacity: 0.5, pointerEvents: 'none' }} className="hidden xl:block">
        <svg width="350" height="400" viewBox="0 0 350 400" fill="none">
          <path d="M320 0 Q180 100 260 200 Q340 300 200 400" stroke="#FF6D6D" strokeWidth="5" fill="none" strokeLinecap="round"/>
        </svg>
      </div>

      <div style={{ maxWidth: 1300, margin: '0 auto', display: 'flex', flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }} className="justify-center lg:justify-between gap-10 lg:gap-20">
        {/* LEFT: Text */}
        <div className="fade-up text-center lg:text-left" style={{ flex: '1 1 400px', minWidth: 280, maxWidth: 700 }}>
          {/* Pink radial glow behind heading */}
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <div style={{ position: 'absolute', top: -30, left: -20, width: 280, height: 200, background: 'radial-gradient(ellipse, rgba(255,107,107,0.15) 0%, transparent 70%)', pointerEvents: 'none', borderRadius: '50%' }} className="hidden md:block" />
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 'clamp(32px, 5vw, 56px)', lineHeight: 1.35, color: '#000', position: 'relative' }}>
              <span className="underline-gold underline-gold-sm" style={{ fontStyle: 'italic' }}>Tomorrow</span> should<br/>
              be better than today
            </h2>
          </div>
          <p style={{ marginTop: 28, fontFamily: "'Satoshi','DM Sans',sans-serif", fontSize: 'clamp(16px, 1.8vw, 24px)', lineHeight: 1.6, color: '#000', maxWidth: 640 }} className="mx-auto lg:mx-0">
            We are a team of strategists, designers communicators, researchers. Togeather, we belive that progress only happens when you refuse to play things safe.
          </p>
          <div style={{ marginTop: 40 }}>
            <span className="read-more-link">Read more</span>
          </div>
        </div>

        {/* RIGHT: Circular image + red triangle */}
        <div className="fade-up delay-1" style={{ flex: '1 1 300px', maxWidth: 620, position: 'relative', display: 'flex', justifyContent: 'center' }}>
          {/* Top-right red triangle */}
          <div style={{
            position: 'absolute', top: -20, right: 20,
            width: 0, height: 0,
            borderLeft: '50px solid transparent',
            borderRight: '50px solid transparent',
            borderBottom: '86px solid #FF7171',
            zIndex: 2,
          }} className="hidden md:block" />
          {/* Bottom-left red triangle */}
          <div style={{
            position: 'absolute', bottom: -10, left: 20,
            width: 0, height: 0,
            borderLeft: '0px solid transparent',
            borderRight: '90px solid transparent',
            borderTop: '155px solid #FF7171',
            zIndex: 0,
          }} className="hidden md:block" />
          {/* Circle image */}
          <div style={{ borderRadius: '50%', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.15)', position: 'relative', zIndex: 1, maxWidth: '100%' }} className="w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[420px] md:h-[420px] lg:w-[480px] lg:h-[480px]">
            <img
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=600&fit=crop&crop=center"
              alt="Business meeting"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
export default AboutSection
