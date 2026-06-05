import { useEffect, useRef } from 'react'

const services = [
  { label: 'Office of multiple\ninterest content', title: 'Colaborative & partnership' },
  { label: 'The hanger US Air force\ndigital experimental', title: 'We talk about our weight' },
  { label: 'Delta faucet content,\nsocial, digital', title: 'Piloting digital confidence', hasCircle: true },
]

const ServicesSection = () => {
  const ref = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible') }), { threshold: 0.12 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} style={{ background: '#fff', overflow: 'hidden', position: 'relative' }} className="py-12 md:py-20 lg:py-[100px] px-4 sm:px-8 md:px-12 lg:px-20 xl:px-[8vw]">
      {/* Red curve top-right */}
      <div style={{ position: 'absolute', right: -20, top: 60, pointerEvents: 'none', opacity: 0.45 }}>
        <svg width="280" height="250" viewBox="0 0 280 250" fill="none">
          <path d="M260 0 Q300 100 200 150 Q100 200 120 250" stroke="#FF6D6D" strokeWidth="4" fill="none" strokeLinecap="round"/>
        </svg>
      </div>

      <div style={{ maxWidth: 1300, margin: '0 auto' }}>
        {/* Heading */}
        <div className="fade-up" style={{ marginBottom: 60 }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 'clamp(32px,6vw,100px)', lineHeight: 1.15, color: '#000' }} className="text-center md:text-left">
            What we <span className="highlight-green">can</span><br/>
            <span className="underline-gold underline-gold-sm">offer you!</span>
          </h2>
        </div>

        {/* Service rows */}
        <div className="fade-up delay-1">
          {services.map((s, i) => (
            <div key={i} className="service-row" style={{ position: 'relative' }}>
              {/* Label */}
              <p style={{ fontFamily: "'Satoshi','DM Sans',sans-serif", fontSize: 'clamp(14px,1.2vw,22px)', lineHeight: 1.5, color: '#000', whiteSpace: 'pre-line', paddingRight: 20 }}>
                {s.label}
              </p>
              {/* Title */}
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 400, fontSize: 'clamp(24px,3vw,56px)', lineHeight: 1.25, color: '#000', position: 'relative' }}>
                {s.title}
                {s.hasCircle && (
                  <span style={{
                    position: 'absolute', right: '5%', top: '50%', transform: 'translateY(-50%)',
                    width: 60, height: 60, borderRadius: '50%', overflow: 'hidden', display: 'inline-block'
                  }} className="hidden sm:inline-block md:static md:ml-4 lg:absolute lg:right-[120px]">
                    <img src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=120&h=120&fit=crop&crop=face" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </span>
                )}
              </h3>
              {/* Arrow */}
              <div style={{ display: 'flex', justifyContent: 'flex-end' }} className="hidden md:flex">
                <span className="svc-arrow" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default ServicesSection
