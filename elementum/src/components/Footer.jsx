const cols = [
  {
    title: 'Company',
    links: ['Home', 'About', 'Studio', 'Service', 'Blog'],
  },
  {
    title: 'Terms & Policies',
    links: ['Privacy Policy', 'Terms & Conditions', 'Custom', 'Accessibility'],
  },
  {
    title: 'Follow Us',
    links: ['Instagram', 'LinkedIn', 'YouTube', 'Twitter'],
  },
  {
    title: 'Terms & Policies',
    links: ['1498w Fluton ste, STE 2D Chicago, IL 63867', '(123) 456-789000', 'info@elementum.com'],
  },
]

const Footer = () => (
  <footer style={{ background: '#D7EEDD' }} className="py-12 md:py-20 px-4 sm:px-8 md:px-12 lg:px-20 xl:px-[8vw]">
    <div style={{ maxWidth: 1300, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 40, marginBottom: 60 }} className="text-center sm:text-left">
        {cols.map((col, i) => (
          <div key={i}>
            <h4 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 22, lineHeight: '30px', color: '#000', marginBottom: 20 }}>
              {col.title}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {col.links.map((link, j) => (
                <li key={j} style={{ marginBottom: 10 }}>
                  <a href="#" style={{ fontFamily: "'Satoshi','DM Sans',sans-serif", fontSize: 20, lineHeight: '30px', color: '#000', textDecoration: 'none', transition: 'opacity 0.2s' }}
                    onMouseEnter={e=>e.target.style.opacity='0.5'}
                    onMouseLeave={e=>e.target.style.opacity='1'}
                  >{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', paddingTop: 20 }}>
        <p style={{ fontFamily: "'Satoshi','DM Sans',sans-serif", fontSize: 18, color: '#000' }}>
          ©2022 Elementum. All rights reserved
        </p>
      </div>
    </div>
  </footer>
)
export default Footer
