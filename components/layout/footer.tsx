'use client'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Solutions',
      links: [
        { label: 'Fulfillment', href: '/services/fulfillment' },
        { label: 'Warehousing', href: '/services/warehousing' },
        { label: 'Amazon FBA', href: '/services/amazon-fba' },
        { label: 'Cross-Border', href: '/services/cross-border' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Blog', href: '/blog' },
        { label: 'Case Studies', href: '/case-studies' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { label: 'Documentation', href: '/docs' },
        { label: 'API Reference', href: '/api' },
        { label: 'Help Center', href: '/help' },
        { label: 'Status', href: '/status' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Security', href: '/security' },
        { label: 'Compliance', href: '/compliance' }
      ]
    }
  ]

  const socialLinks = [
    { icon: '💼', label: 'LinkedIn', href: 'https://linkedin.com/company/helyot' },
    { icon: '🐦', label: 'Twitter', href: 'https://twitter.com/helyot' },
    { icon: '📚', label: 'GitHub', href: 'https://github.com/helyot' },
    { icon: '📹', label: 'YouTube', href: 'https://youtube.com/c/helyot' }
  ]

  return (
    <footer style={{
      backgroundColor: '#0f172a',
      color: 'white',
      padding: '4rem 0 2rem'
    }}>
      <div className="container">
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          {/* Main Footer Content */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
            gap: '3rem',
            marginBottom: '3rem'
          }}>
            
            {/* Company Info */}
            <div>
              <div style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                marginBottom: '1rem',
                color: 'white'
              }}>
                HELYOT
              </div>
              <p style={{
                color: '#94a3b8',
                lineHeight: '1.6',
                fontSize: '0.875rem',
                marginBottom: '2rem',
                maxWidth: '300px'
              }}>
                Enterprise-grade logistics infrastructure for global commerce. 
                Powered by AI and real-time data analytics.
              </p>
              
              {/* Contact Info */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                marginBottom: '2rem'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  color: '#94a3b8',
                  fontSize: '0.875rem'
                }}>
                  <span style={{ fontSize: '1rem' }}>📧</span>
                  <a 
                    href="mailto:info@helyot.com"
                    style={{
                      color: '#94a3b8',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#60a5fa';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#94a3b8';
                    }}
                  >
                    info@helyot.com
                  </a>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  color: '#94a3b8',
                  fontSize: '0.875rem'
                }}>
                  <span style={{ fontSize: '1rem' }}>📞</span>
                  <a 
                    href="tel:+40312345678"
                    style={{
                      color: '#94a3b8',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#60a5fa';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#94a3b8';
                    }}
                  >
                    +40 312 345 678
                  </a>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  color: '#94a3b8',
                  fontSize: '0.875rem'
                }}>
                  <span style={{ fontSize: '1rem', marginTop: '0.125rem' }}>📍</span>
                  <span>Bucharest, Romania</span>
                </div>
              </div>

              {/* Social Links */}
              <div style={{
                display: 'flex',
                gap: '1rem'
              }}>
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '40px',
                      height: '40px',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      fontSize: '1.125rem',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(96, 165, 250, 0.2)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Footer Sections */}
            {footerSections.map((section, index) => (
              <div key={index}>
                <h4 style={{
                  fontWeight: '600',
                  marginBottom: '1rem',
                  fontSize: '0.875rem',
                  color: 'white',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  {section.title}
                </h4>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem'
                }}>
                  {section.links.map((link, linkIndex) => (
                    <a
                      key={linkIndex}
                      href={link.href}
                      style={{
                        color: '#94a3b8',
                        textDecoration: 'none',
                        fontSize: '0.875rem',
                        transition: 'color 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#60a5fa';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#94a3b8';
                      }}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Newsletter Subscription */}
          <div style={{
            padding: '2rem',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '12px',
            marginBottom: '3rem'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              gap: '1rem',
              alignItems: 'end'
            }}>
              <div>
                <h4 style={{
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  color: 'white'
                }}>
                  Stay Updated
                </h4>
                <p style={{
                  color: '#94a3b8',
                  fontSize: '0.875rem',
                  margin: 0
                }}>
                  Get the latest news and updates about European logistics
                </p>
              </div>
              <div style={{
                display: 'flex',
                gap: '0.5rem'
              }}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  style={{
                    padding: '0.75rem 1rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '8px',
                    color: 'white',
                    fontSize: '0.875rem',
                    minWidth: '250px',
                    outline: 'none'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#60a5fa';
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                  }}
                />
                <button
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: '#2563eb',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontWeight: '600',
                    fontSize: '0.875rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#1d4ed8';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#2563eb';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div style={{
            borderTop: '1px solid #334155',
            paddingTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div style={{
              color: '#94a3b8',
              fontSize: '0.875rem'
            }}>
              © {currentYear} Helyot Technologies. All rights reserved.
            </div>
            
            <div style={{
              display: 'flex',
              gap: '2rem',
              alignItems: 'center'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#94a3b8',
                fontSize: '0.75rem'
              }}>
                <span>🌍</span>
                <span>Global Logistics Infrastructure</span>
              </div>
              
              <div style={{
                display: 'flex',
                gap: '1rem',
                alignItems: 'center'
              }}>
                <a 
                  href="/security"
                  style={{
                    color: '#94a3b8',
                    fontSize: '0.75rem',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#60a5fa';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#94a3b8';
                  }}
                >
                  Security
                </a>
                <a 
                  href="/privacy"
                  style={{
                    color: '#94a3b8',
                    fontSize: '0.75rem',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#60a5fa';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#94a3b8';
                  }}
                >
                  Privacy
                </a>
                <a 
                  href="/terms"
                  style={{
                    color: '#94a3b8',
                    fontSize: '0.75rem',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#60a5fa';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#94a3b8';
                  }}
                >
                  Terms
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          div > div:first-child {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          div > div:first-child > div:first-child {
            grid-column: 1 / -1;
          }
          div > div:nth-child(2) > div {
            grid-template-columns: 1fr !important;
          }
          div > div:last-child {
            flex-direction: column;
            text-align: center;
          }
        }
        
        input::placeholder {
          color: #64748b;
        }
      `}</style>
    </footer>
  )
}