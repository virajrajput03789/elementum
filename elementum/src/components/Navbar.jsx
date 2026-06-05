import { useState, useEffect } from 'react'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: '#fff',
      boxShadow: scrolled ? '0 2px 12px rgba(0,0,0,0.07)' : 'none',
      transition: 'box-shadow 0.3s',
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between'
    }} className="h-16 md:h-20 lg:h-[100px] px-4 sm:px-8 md:px-12 lg:px-20 xl:px-[160px]">
      {/* Logo */}
      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(20px, 4vw, 28px)', fontWeight: 700, letterSpacing: '-0.01em' }}>
        Elementum
      </span>

      {/* Desktop links */}
      <ul style={{ listStyle: 'none', margin: 0 }} className="hidden md:flex gap-6 lg:gap-10 xl:gap-[60px]">
        {['Home','Studio','Services','Contact',"FAQ's"].map(l => (
          <li key={l}>
            <a href="#" style={{ fontFamily: "'Satoshi','DM Sans',sans-serif", fontWeight: 500, fontSize: 'clamp(14px, 1.2vw, 18px)', color: '#000', textDecoration: 'none', transition: 'opacity 0.2s', whiteSpace: 'nowrap' }}
              onMouseEnter={e=>e.target.style.opacity='0.5'}
              onMouseLeave={e=>e.target.style.opacity='1'}
            >{l}</a>
          </li>
        ))}
      </ul>

      {/* Hamburger */}
      <button onClick={() => setOpen(!open)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 5 }} className="md:hidden">
        <span style={{ display: 'block', width: 28, height: 2, background: '#000', transition: 'all 0.3s', transform: open ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
        <span style={{ display: 'block', width: 28, height: 2, background: '#000', opacity: open ? 0 : 1, transition: 'all 0.3s' }} />
        <span style={{ display: 'block', width: 28, height: 2, background: '#000', transition: 'all 0.3s', transform: open ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
      </button>

      {/* Mobile menu */}
      {open && (
        <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#fff', padding: '16px 32px', boxShadow: '0 8px 20px rgba(0,0,0,0.1)', borderTop: '1px solid #f0f0f0' }} className="md:hidden">
          {['Home','Studio','Services','Contact',"FAQ's"].map(l => (
            <a key={l} href="#" style={{ display: 'block', padding: '12px 0', fontSize: 18, fontWeight: 500, color: '#000', textDecoration: 'none', borderBottom: '1px solid #f0f0f0' }} onClick={()=>setOpen(false)}>{l}</a>
          ))}
        </div>
      )}
    </nav>
  )
}
export default Navbar
