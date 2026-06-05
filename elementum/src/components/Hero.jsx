import { useEffect } from 'react'

const avatars = [
  { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&h=240&fit=crop&crop=face', size: 180, top: 0, left: '2%', border: false },
  { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=240&h=240&fit=crop&crop=face', size: 200, top: 40, left: '15%', border: true },
  { src: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=240&h=240&fit=crop&crop=face', size: 170, top: 10, left: '30%', border: false },
  { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&h=240&fit=crop&crop=face', size: 190, top: 50, left: '44%', border: false },
  { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&h=240&fit=crop&crop=face', size: 185, top: 5, left: '58%', border: true },
  { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=240&h=240&fit=crop&crop=face', size: 175, top: 45, left: '71%', border: false },
  { src: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=240&h=240&fit=crop&crop=face', size: 165, top: 0, left: '83%', border: false },
  { src: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=240&h=240&fit=crop&crop=face', size: 190, top: 50, left: '92%', border: true },
]

const Hero = () => {
  useEffect(() => {
    const els = document.querySelectorAll('.hero-fade')
    const io = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible') }), { threshold: 0.1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section style={{ background: '#fff', overflow: 'hidden', position: 'relative' }} className="pt-24 md:pt-[120px] pb-12 md:pb-20 px-4 sm:px-8 md:px-12 lg:px-20 xl:px-[8vw]">
      {/* Decorative - purple blob top right */}
      <div className="float hidden sm:block" style={{
        position: 'absolute', top: 60, right: 40,
        width: 80, height: 100,
        background: '#934CEC',
        borderRadius: '60% 40% 70% 30% / 50% 60% 40% 50%',
        opacity: 0.85,
        zIndex: 0
      }} />
      {/* Decorative - red squiggle left */}
      <div style={{ position: 'absolute', left: 20, top: 140, zIndex: 0, opacity: 0.7 }} className="hidden lg:block">
        <svg width="60" height="200" viewBox="0 0 60 200" fill="none">
          <path d="M30 10 Q55 50 25 80 Q5 110 35 140 Q60 170 30 190" stroke="#000" strokeWidth="7" fill="none" strokeLinecap="round"/>
          <path d="M20 10 Q45 50 15 80 Q-5 110 25 140 Q50 170 20 190" stroke="#FF7171" strokeWidth="5" fill="none" strokeLinecap="round"/>
        </svg>
      </div>

      {/* Headline */}
      <div className="fade-up hero-fade" style={{ textAlign: 'center', padding: '0 20px', position: 'relative', zIndex: 1 }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 'clamp(32px, 8vw, 100px)', lineHeight: 1.2, color: '#000', maxWidth: 1100, margin: '0 auto' }}>
          The <span className="underline-gold" style={{ fontStyle: 'italic' }}>thinkers</span> and doers<br/>
          were <span className="highlight-pink">changing</span> the <span className="highlight-green">status</span><br/>
          Quo with
        </h1>
      </div>

      {/* Subtitle */}
      <div className="fade-up delay-1 hero-fade" style={{ textAlign: 'center', marginTop: 32, padding: '0 20px', position: 'relative', zIndex: 1 }}>
        <p style={{ fontFamily: "'Satoshi','DM Sans',sans-serif", fontSize: 'clamp(16px,2vw,24px)', lineHeight: 1.6, color: '#000', maxWidth: 780, margin: '0 auto' }}>
          We are a team of strategists, designers communicators, researchers. Togeather,<br className="hidden md:block"/>
          we belive that progress only highappens when you refuse to play things safe.
        </p>
      </div>

      {/* Avatars - staggered scattered row on desktop, scrollable/flex on mobile */}
      <div className="fade-up delay-2 hero-fade h-[140px] md:h-[260px] overflow-x-auto md:overflow-visible flex md:block gap-4 px-6 md:px-0 no-scrollbar" style={{ position: 'relative', marginTop: 48, maxWidth: 1400, marginLeft: 'auto', marginRight: 'auto' }}>
        {avatars.map((a, i) => (
          <img
            key={i}
            src={a.src}
            alt={`team ${i}`}
            className="flex-shrink-0 md:absolute w-[80px] h-[80px] md:w-auto md:h-auto"
            style={{
              borderRadius: '50%',
              objectFit: 'cover',
              border: a.border ? '8px solid #fff' : '3px solid #fff',
              boxShadow: '0 6px 24px rgba(0,0,0,0.13)',
              transition: 'transform 0.3s ease',
              cursor: 'pointer',
              '--top': a.top + 'px',
              '--left': a.left,
              '--size': a.size + 'px'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          />
        ))}
        <style>{`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          @media (min-width: 768px) {
            .hero-fade img {
              top: var(--top);
              left: var(--left);
              width: var(--size) !important;
              height: var(--size) !important;
            }
          }
        `}</style>
      </div>
    </section>
  )
}
export default Hero
