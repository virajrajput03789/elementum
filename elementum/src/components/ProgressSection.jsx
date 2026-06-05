import { useEffect, useRef } from 'react'

const ProgressSection = () => {
  const ref = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible') }), { threshold: 0.12 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} style={{ background: '#fff', overflow: 'hidden', position: 'relative' }} className="py-12 md:py-20 lg:py-[100px] px-4 sm:px-8 md:px-12 lg:px-20 xl:px-[8vw]">
      {/* Red curved line decorative left-bottom */}
      <div style={{ position: 'absolute', left: 0, bottom: -40, opacity: 0.5, pointerEvents: 'none' }} className="hidden xl:block">
        <svg width="500" height="350" viewBox="0 0 500 350" fill="none">
          <path d="M0 280 Q120 180 200 220 Q320 260 450 80" stroke="#FF6D6D" strokeWidth="5" fill="none" strokeLinecap="round"/>
        </svg>
      </div>

      <div style={{ maxWidth: 1300, margin: '0 auto', display: 'flex', flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap-reverse' }} className="justify-center lg:justify-between gap-10 lg:gap-20">
        {/* LEFT: Image with red polygons */}
        <div className="fade-up" style={{ flex: '1 1 300px', maxWidth: 620, position: 'relative', display: 'flex', justifyContent: 'center' }}>
          {/* Bottom-left large red triangle */}
          <div style={{
            position: 'absolute', bottom: -20, left: 0,
            width: 0, height: 0,
            borderRight: '130px solid transparent',
            borderBottom: '220px solid #FF7171',
            zIndex: 0,
          }} className="hidden md:block" />
          {/* Small second triangle */}
          <div style={{
            position: 'absolute', bottom: 80, left: 70,
            width: 0, height: 0,
            borderRight: '80px solid transparent',
            borderBottom: '140px solid #FF7171',
            zIndex: 0,
            opacity: 0.75
          }} className="hidden md:block" />
          {/* Circle image */}
          <div style={{ borderRadius: '50%', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.15)', position: 'relative', zIndex: 1, maxWidth: '100%' }} className="w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[420px] md:h-[420px] lg:w-[480px] lg:h-[480px]">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=600&fit=crop&crop=center"
              alt="Team working"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>

        {/* RIGHT: Text */}
        <div className="fade-up delay-1 text-center lg:text-left" style={{ flex: '1 1 400px', minWidth: 280, maxWidth: 700 }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 'clamp(32px, 5vw, 56px)', lineHeight: 1.35, color: '#000' }}>
            See how we can<br/>
            help you progress
          </h2>
          <p style={{ marginTop: 28, fontFamily: "'Satoshi','DM Sans',sans-serif", fontSize: 'clamp(16px, 1.8vw, 24px)', lineHeight: 1.6, color: '#000', maxWidth: 640 }} className="mx-auto lg:mx-0">
            We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design digital, comms and social research.
          </p>
          <div style={{ marginTop: 40 }}>
            <span className="read-more-link">Read more</span>
          </div>
        </div>
      </div>
    </section>
  )
}
export default ProgressSection
