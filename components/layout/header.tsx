'use client'

import { useState, useEffect } from 'react'

interface NavItem {
  label: string
  href: string
  current?: boolean
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems: NavItem[] = [
    { label: 'Home', href: '/', current: true },
    { label: 'Services', href: '/services' },
    { label: 'Industries', href: '/industries' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' }
  ]

  return (
    <header style={{
      backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'white',
      padding: '1rem 0',
      borderBottom: isScrolled ? '1px solid #e2e8f0' : 'none',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      backdropFilter: 'blur(10px)',
      transition: 'all 0.3s ease',
      boxShadow: isScrolled ? '0 4px 20px rgba(0, 0, 0, 0.08)' : 'none'
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          {/* Логотип */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <a href="/" style={{
              textDecoration: 'none',
              color: 'inherit'
            }}>
              <div style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: '#1e3a8a',
                letterSpacing: '-0.025em'
              }}>
                HELYOT
              </div>
            </a>
            <div style={{
              height: '20px',
              width: '1px',
              backgroundColor: '#e2e8f0',
              margin: '0 0.5rem'
            }}></div>
            <div style={{
              fontSize: '0.75rem',
              fontWeight: '500',
              color: '#64748b',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Enterprise Logistics
            </div>
          </div>

          {/* Десктопная навигация */}
          <nav style={{
            display: 'flex',
            gap: '2rem',
            alignItems: 'center'
          }}>
            {navItems.map((item) => (
              <a 
                key={item.href}
                href={item.href}
                style={{
                  color: item.current ? '#2563eb' : '#475569',
                  fontWeight: '500',
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease',
                  padding: '0.5rem 0.75rem',
                  borderRadius: '6px',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  if (!item.current) {
                    e.currentTarget.style.color = '#1e40af';
                    e.currentTarget.style.backgroundColor = '#f8fafc';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!item.current) {
                    e.currentTarget.style.color = '#475569';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                {item.label}
                {item.current && (
                  <div style={{
                    position: 'absolute',
                    bottom: '-8px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '4px',
                    height: '4px',
                    backgroundColor: '#2563eb',
                    borderRadius: '50%'
                  }}></div>
                )}
              </a>
            ))}
          </nav>

          {/* CTA Button Group */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <a 
              href="tel:+40312345678"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#475569',
                textDecoration: 'none',
                fontSize: '0.875rem',
                fontWeight: '500',
                transition: 'color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#1e40af';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#475569';
              }}
            >
              <span style={{ fontSize: '1rem' }}>📞</span>
              +40 312 345 678
            </a>
            
            <a 
              href="/contact"
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: '#2563eb',
                color: 'white',
                fontWeight: '600',
                fontSize: '0.875rem',
                textDecoration: 'none',
                borderRadius: '8px',
                transition: 'all 0.2s ease',
                border: '1px solid #2563eb'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#1d4ed8';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#2563eb';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Get Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              color: '#475569',
              padding: '0.5rem',
              borderRadius: '6px',
              transition: 'background-color 0.2s ease'
            }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f8fafc';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            ☰
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div style={{
            display: 'none',
            marginTop: '1rem',
            padding: '1rem',
            backgroundColor: '#f8fafc',
            borderRadius: '12px',
            border: '1px solid #e2e8f0'
          }}>
            <nav style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}>
              {navItems.map((item) => (
                <a 
                  key={item.href}
                  href={item.href}
                  style={{
                    color: item.current ? '#2563eb' : '#475569',
                    fontWeight: '500',
                    fontSize: '0.875rem',
                    textDecoration: 'none',
                    padding: '0.75rem 1rem',
                    borderRadius: '6px',
                    transition: 'all 0.2s ease',
                    backgroundColor: item.current ? '#dbeafe' : 'transparent'
                  }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              
              <div style={{
                height: '1px',
                backgroundColor: '#e2e8f0',
                margin: '0.5rem 0'
              }}></div>
              
              <a 
                href="tel:+40312345678"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  color: '#475569',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  padding: '0.75rem 1rem',
                  borderRadius: '6px',
                  transition: 'background-color 0.2s ease'
                }}
              >
                <span style={{ fontSize: '1rem' }}>📞</span>
                +40 312 345 678
              </a>
              
              <a 
                href="/contact"
                style={{
                  padding: '0.75rem 1rem',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  borderRadius: '6px',
                  textAlign: 'center',
                  transition: 'background-color 0.2s ease'
                }}
              >
                Get Quote
              </a>
            </nav>
          </div>
        )}
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          nav:first-of-type {
            display: none !important;
          }
          div:last-child > div {
            display: block !important;
          }
          button[style*="display: none"] {
            display: flex !important;
          }
          div > div:last-child:not(:first-child) {
            display: none !important;
          }
        }
      `}</style>
    </header>
  )
}