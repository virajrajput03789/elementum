import { useEffect, useRef } from 'react'

// Left side scattered avatars (exact Figma positions proportionally)
const leftAvatars = [
  { src: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&h=200&fit=crop&crop=face', size: 125, style: { top: 0, left: 0 } },
  { src: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&crop=face', size: 74, style: { top: 60, left: 140 } },
  { src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=220&h=220&fit=crop&crop=face', size: 216, style: { top: 140, left: 60 } },
  { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=130&h=130&fit=crop&crop=face', size: 123, style: { bottom: 0, left: 0 } },
]
const rightAvatars = [
  { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face', size: 90, style: { top: 40, right: 140 } },
  { src: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=120&h=120&fit=crop&crop=face', size: 112, style: { top: 120, right: 40 } },
  { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=160&h=160&fit=crop&crop=face', size: 146, style: { top: 0, right: 0 } },
  { src: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=300&h=300&fit=crop&crop=face', size: 220, style: { bottom: 0, right: 20 } },
]

const TestimonialSection = () => {
  const ref = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible') }), { threshold: 0.12 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} style={{ background: '#fff', overflow: 'hidden' }} className="py-12 md:py-20 lg:py-[100px] px-4 sm:px-8 md:px-12 lg:px-20 xl:px-[8vw]">
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 20px' }}>
        {/* Heading centered */}
        <div className="fade-up" style={{ textAlign: 'center', marginBottom: 60 }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 'clamp(32px,3.5vw,56px)', lineHeight: 1.2, letterSpacing: '-0.025em', color: '#000', display: 'inline-block', position: 'relative' }}>
            <span className="highlight-green" style={{ display: 'inline' }}>What our customer</span> says{' '}
            <span className="underline-gold underline-gold-sm">About Us</span>
          </h2>
        </div>

        {/* 3-col layout: left avatars | quote | right avatars */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }} className="flex-col lg:flex-row">
          {/* Left avatars */}
          <div className="fade-up" style={{ flex: '0 0 300px', position: 'relative', height: 420, display: 'none' }} id="left-avatars">
            {leftAvatars.map((a, i) => (
              <img key={i} src={a.src} alt={`customer ${i}`}
                style={{ position: 'absolute', width: a.size, height: a.size, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 6px 20px rgba(0,0,0,0.12)', ...a.style }}
              />
            ))}
          </div>

          {/* Quote card - center */}
          <div className="fade-up delay-1" style={{ flex: 1, maxWidth: 879, margin: '0 auto' }}>
            <div style={{
              background: 'rgba(215,238,221,0.3)',
              borderRadius: 60,
              position: 'relative',
            }} className="p-8 md:p-14 lg:p-[56px_72px]">
              {/* Opening quote */}
              <span style={{ position: 'absolute', top: 20, left: 30, fontFamily: "'Playfair Display',serif", fontSize: 48, lineHeight: 1, color: '#000', fontWeight: 700 }} className="md:top-7 md:left-11 md:text-[72px]">"</span>
              {/* Closing quote */}
              <span style={{ position: 'absolute', bottom: 10, right: 30, fontFamily: "'Playfair Display',serif", fontSize: 48, lineHeight: 1, color: '#000', fontWeight: 700, transform: 'rotate(180deg)', display: 'inline-block' }} className="md:bottom-4 md:right-11 md:text-[72px]">"</span>

              <p style={{ fontFamily: "'Satoshi','DM Sans',sans-serif", fontSize: 'clamp(16px,1.5vw,22px)', lineHeight: 1.65, textAlign: 'center', color: '#000', position: 'relative', zIndex: 1 }}>
                Elementum delivered the site with inthe timeline as they requested. Inthe end, the client found a 50% increase in traffic with in days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable
              </p>
            </div>
          </div>

          {/* Right avatars placeholder (hidden on mobile, shown on desktop) */}
          <div style={{ flex: '0 0 300px', position: 'relative', height: 420 }} className="hidden lg:block">
            {rightAvatars.map((a, i) => (
              <img key={i} src={a.src} alt={`customer right ${i}`}
                style={{ position: 'absolute', width: a.size, height: a.size, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 6px 20px rgba(0,0,0,0.12)', ...a.style }}
              />
            ))}
          </div>
        </div>

        {/* On desktop show left avatars too */}
        <style>{`
          @media (min-width: 1024px) {
            #left-avatars { display: block !important; }
          }
        `}</style>
      </div>
    </section>
  )
}
export default TestimonialSection
