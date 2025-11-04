'use client'
import { useState } from 'react'

// Константы для контактов
const COMPANY_INFO = {
  email: 'info@helyot.com',
  phone: '+40 312 345 678',
  address: 'Bucharest, Romania',
  calendlyUrl: 'https://calendly.com/helyot/30min'
}

// Логотипы партнеров
const TRUSTED_BRANDS = [
  'Amazon', 'Shopify', 'DHL', 'FedEx', 'eBay', 
  'WooCommerce', 'Magento', 'Zalando', 'Alibaba', 'Walmart'
]

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})

  // ==================== ДАННЫЕ ====================
  
  // Features - полностью переработанные
  const enterpriseFeatures = [
    { 
      icon: '🚀',
      title: '24-Hour Integration',
      description: 'Seamless API integration with your existing systems'
    },
    { 
      icon: '🛡️',
      title: 'Cargo Insurance',
      description: 'Full insurance coverage for all stored and shipped goods'
    },
    { 
      icon: '🌐',
      title: 'Pan-European Delivery',
      description: 'Fast delivery network across 25+ European countries'
    },
    { 
      icon: '📈',
      title: 'Real-Time Analytics',
      description: 'Advanced dashboard with predictive analytics and insights'
    }
  ]

  // Сегментированные каналы - 4 в ряд
  const contactChannels = [
    {
      icon: '💼',
      title: 'Enterprise Sales',
      description: 'Custom solutions for high-volume businesses',
      href: '#contact-form',
      color: '#2563eb'
    },
    {
      icon: '🔧',
      title: 'Technical Support', 
      description: 'API documentation and integration help',
      href: 'mailto:tech@helyot.com',
      color: '#059669'
    },
    {
      icon: '🤝',
      title: 'Partnerships',
      description: 'Channel partnerships and strategic alliances',
      href: 'mailto:partners@helyot.com',
      color: '#7c3aed'
    },
    {
      icon: '👥',
      title: 'Customer Success',
      description: 'Existing customer support and account management',
      href: 'mailto:success@helyot.com',
      color: '#dc2626'
    }
  ]

  // Европейские страны + популярные
  const countries = [
    'Germany', 'France', 'Italy', 'Spain', 'Netherlands', 'Belgium',
    'Poland', 'Sweden', 'Austria', 'Switzerland', 'Denmark', 'Norway',
    'Finland', 'Portugal', 'Ireland', 'Czech Republic', 'Hungary',
    'Romania', 'Greece', 'United Kingdom', 'United States', 'Canada',
    'Australia', 'United Arab Emirates', 'Singapore', 'Japan'
  ]

  // FAQ
  const faqItems = [
    {
      question: 'What is the typical integration timeline?',
      answer: 'Most clients are fully operational within 3-5 business days. Our technical team works parallel on all integrations to ensure fastest time-to-market.'
    },
    {
      question: 'Do you support custom integration requirements?',
      answer: 'Yes, we provide custom API solutions and webhook configurations for enterprise clients with unique system architectures.'
    },
    {
      question: 'What are your service level agreements?',
      answer: 'We guarantee 99.9% system uptime, 24/7 customer support, and 2-hour response time for critical issues.'
    }
  ]

  // Отзывы клиентов
  const testimonials = [
    {
      text: 'Helyot reduced our European delivery times by 40% while cutting logistics costs by 25%. Their technology platform is exceptional.',
      author: 'Global E-commerce Brand',
      role: 'Head of Supply Chain'
    },
    {
      text: 'The API integration was seamless. We were processing orders across Europe within 72 hours of signing.',
      author: 'Tech Startup',
      role: 'CTO'
    },
    {
      text: 'Real-time visibility and predictive analytics helped us optimize inventory across 3 fulfillment centers.',
      author: 'Retail Chain',
      role: 'Operations Director'
    }
  ]

  // ==================== ОБРАБОТКА ФОРМЫ ====================
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormStatus('sending')
    
    const formData = new FormData(e.currentTarget)
    const data = {
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      phone: formData.get('phone') as string,
      email: formData.get('email') as string,
      company: formData.get('company') as string,
      country: formData.get('country') as string,
      monthlyVolume: formData.get('monthlyVolume') as string,
    }

    // Простая валидация
    const errors: Record<string, string> = {}
    if (!data.firstName) errors.firstName = 'Required field'
    if (!data.email.includes('@')) errors.email = 'Invalid email format'
    if (!data.phone) errors.phone = 'Required field'

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      setFormStatus('error')
      return
    }

    try {
      // Имитация отправки
      await new Promise(resolve => setTimeout(resolve, 1500))
      setFormStatus('success')
      alert('Thank you! Our team will contact you within 2 hours.')
      ;(e.target as HTMLFormElement).reset()
      setFormErrors({})
    } catch (error) {
      setFormStatus('error')
      alert('Submission error. Please try again or contact us directly.')
    }
  }

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <div className="fade-in">
      {/* Навигация */}
      <header style={{
        backgroundColor: 'white',
        padding: '16px 0',
        borderBottom: '1px solid #e5e5e5',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{
              fontSize: '24px',
              fontWeight: '600',
              color: '#1a1a1a',
              letterSpacing: '-0.5px'
            }}>
              <a href="/" style={{textDecoration: 'none', color: 'inherit'}}>HELYOT</a>
            </div>

            <nav style={{
              display: 'flex',
              gap: '32px',
              alignItems: 'center'
            }}>
              <a href="/" style={{
                color: '#666',
                fontWeight: '400',
                fontSize: '14px',
                textDecoration: 'none'
              }}>Home</a>
              <a href="/services" style={{
                color: '#666',
                fontWeight: '400',
                fontSize: '14px',
                textDecoration: 'none'
              }}>Services</a>
              <a href="/industries" style={{
                color: '#666',
                fontWeight: '400',
                fontSize: '14px',
                textDecoration: 'none'
              }}>Industries</a>
              <a href="/contact" style={{
                color: '#2563eb',
                fontWeight: '400',
                fontSize: '14px',
                textDecoration: 'none'
              }}>Contact</a>
            </nav>

            <a href="#contact-form" style={{
              padding: '10px 20px',
              backgroundColor: '#2563eb',
              color: 'white',
              fontWeight: '500',
              border: 'none',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '14px',
              display: 'inline-block'
            }}>
              Get Quote
            </a>
          </div>
        </div>
      </header>

      {/* Герой-секция - ПЕРЕРАБОТАННАЯ */}
      <section style={{
        background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
        color: 'white',
        padding: '100px 0 80px',
        textAlign: 'center'
      }}>
        <div className="container">
          <div style={{
            maxWidth: '800px',
            margin: '0 auto'
          }}>
            <h1 style={{
              fontSize: '3.5rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              lineHeight: '1.1',
              letterSpacing: '-0.02em'
            }}>
              Enterprise Logistics Solutions
            </h1>
            <p style={{
              fontSize: '1.25rem',
              lineHeight: '1.6',
              color: 'rgba(255,255,255,0.9)',
              marginBottom: '3rem'
            }}>
              Scale your global fulfillment with AI-powered logistics infrastructure. 
              Trusted by fast-growing brands worldwide.
            </p>

            {/* Новые CTA кнопки */}
            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: '4rem'
            }}>
              <a 
                href={COMPANY_INFO.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '1rem 2rem',
                  backgroundColor: 'white',
                  color: '#2563eb',
                  fontWeight: '600',
                  border: 'none',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontSize: '1rem',
                  display: 'inline-block',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Schedule Demo
              </a>
              <a 
                href="#contact-form"
                style={{
                  padding: '1rem 2rem',
                  backgroundColor: 'transparent',
                  color: 'white',
                  fontWeight: '600',
                  border: '2px solid white',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontSize: '1rem',
                  display: 'inline-block',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.color = '#2563eb';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = 'white';
                }}
              >
                Contact Sales
              </a>
            </div>

            {/* Features - ПЕРЕРАБОТАННЫЕ */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '2rem',
              maxWidth: '1000px',
              margin: '0 auto'
            }}>
              {enterpriseFeatures.map((feature, index) => (
                <div key={index} style={{
                  textAlign: 'center',
                  padding: '2rem 1rem'
                }}>
                  <div style={{
                    fontSize: '3rem',
                    marginBottom: '1rem',
                    opacity: '0.9'
                  }}>
                    {feature.icon}
                  </div>
                  <h3 style={{
                    fontSize: '1.125rem',
                    fontWeight: '600',
                    marginBottom: '0.5rem',
                    color: 'white'
                  }}>
                    {feature.title}
                  </h3>
                  <p style={{
                    fontSize: '0.875rem',
                    color: 'rgba(255,255,255,0.8)',
                    lineHeight: '1.4',
                    margin: 0
                  }}>
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Блок доверия - УЛУЧШЕННЫЙ */}
      <section style={{
        backgroundColor: '#f8fafc',
        padding: '3rem 0',
        borderBottom: '1px solid #e2e8f0'
      }}>
        <div className="container">
          <div style={{
            textAlign: 'center',
            marginBottom: '2rem'
          }}>
            <p style={{
              color: '#64748b',
              fontSize: '0.875rem',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Trusted by Industry Leaders
            </p>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '2rem',
            alignItems: 'center'
          }}>
            {TRUSTED_BRANDS.map((brand, index) => (
              <div key={index} style={{
                textAlign: 'center',
                padding: '1rem',
                filter: 'grayscale(100%)',
                opacity: 0.7,
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.filter = 'grayscale(0%)';
                e.currentTarget.style.opacity = '1';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.filter = 'grayscale(100%)';
                e.currentTarget.style.opacity = '0.7';
              }}
              >
                <span style={{
                  fontSize: '1rem',
                  fontWeight: '600',
                  color: '#334155'
                }}>
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Сегментированные CTA - 4 В РЯД */}
      <section style={{
        padding: '5rem 0',
        backgroundColor: 'white'
      }}>
        <div className="container">
          <div style={{
            textAlign: 'center',
            marginBottom: '4rem'
          }}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '1rem',
              color: '#1e293b'
            }}>
              How can we help?
            </h2>
            <p style={{
              color: '#64748b',
              fontSize: '1.125rem',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Connect with the right team for your specific needs
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem'
          }}>
            {contactChannels.map((channel, index) => (
              <a
                key={index}
                href={channel.href}
                style={{
                  display: 'block',
                  padding: '2.5rem 2rem',
                  backgroundColor: 'white',
                  borderRadius: '16px',
                  border: '1px solid #e2e8f0',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'all 0.3s ease',
                  textAlign: 'center',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 25px 50px rgba(0,0,0,0.15)';
                  e.currentTarget.style.borderColor = channel.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                }}
              >
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1.5rem'
                }}>
                  {channel.icon}
                </div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '1rem',
                  color: '#1e293b'
                }}>
                  {channel.title}
                </h3>
                <p style={{
                  color: '#64748b',
                  fontSize: '0.875rem',
                  lineHeight: '1.5'
                }}>
                  {channel.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Основной контент - УЛУЧШЕННЫЙ */}
      <section style={{backgroundColor: '#f8fafc', padding: '5rem 0'}}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4rem',
            alignItems: 'start'
          }}>
            
            {/* Левая колонка - УЛУЧШЕННАЯ ФОРМА */}
            <div id="contact-form">
              <div style={{
                backgroundColor: 'white',
                padding: '3rem',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 25px rgba(0,0,0,0.05)'
              }}>
                <h2 style={{
                  fontSize: '2rem',
                  fontWeight: '700',
                  marginBottom: '0.5rem',
                  color: '#1e293b'
                }}>
                  Request Enterprise Demo
                </h2>
                <p style={{
                  color: '#64748b',
                  marginBottom: '2.5rem',
                  fontSize: '1rem'
                }}>
                  Speak with our solutions team to get a custom proposal
                </p>

                <form onSubmit={handleSubmit} style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.5rem'
                }}>
                  {/* Имя и Фамилия */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '1rem'
                  }}>
                    <div>
                      <input 
                        name="firstName" 
                        type="text" 
                        placeholder="First Name *"
                        required
                        style={{
                          width: '100%',
                          padding: '1rem 1.25rem',
                          border: `1px solid ${formErrors.firstName ? '#ef4444' : '#e2e8f0'}`,
                          borderRadius: '8px',
                          fontSize: '0.875rem',
                          transition: 'border-color 0.2s ease',
                          fontFamily: 'inherit',
                          backgroundColor: formErrors.firstName ? '#fef2f2' : 'white'
                        }}
                      />
                      {formErrors.firstName && (
                        <div style={{color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem'}}>
                          {formErrors.firstName}
                        </div>
                      )}
                    </div>
                    <div>
                      <input 
                        name="lastName" 
                        type="text" 
                        placeholder="Last Name *"
                        required
                        style={{
                          width: '100%',
                          padding: '1rem 1.25rem',
                          border: `1px solid ${formErrors.lastName ? '#ef4444' : '#e2e8f0'}`,
                          borderRadius: '8px',
                          fontSize: '0.875rem',
                          transition: 'border-color 0.2s ease',
                          fontFamily: 'inherit',
                          backgroundColor: formErrors.lastName ? '#fef2f2' : 'white'
                        }}
                      />
                    </div>
                  </div>

                  {/* Телефон и Email */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '1rem'
                  }}>
                    <div>
                      <input 
                        name="phone" 
                        type="tel" 
                        placeholder="Phone *"
                        required
                        style={{
                          width: '100%',
                          padding: '1rem 1.25rem',
                          border: `1px solid ${formErrors.phone ? '#ef4444' : '#e2e8f0'}`,
                          borderRadius: '8px',
                          fontSize: '0.875rem',
                          transition: 'border-color 0.2s ease',
                          fontFamily: 'inherit',
                          backgroundColor: formErrors.phone ? '#fef2f2' : 'white'
                        }}
                      />
                      {formErrors.phone && (
                        <div style={{color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem'}}>
                          {formErrors.phone}
                        </div>
                      )}
                    </div>
                    <div>
                      <input 
                        name="email" 
                        type="email" 
                        placeholder="Work Email *"
                        required
                        style={{
                          width: '100%',
                          padding: '1rem 1.25rem',
                          border: `1px solid ${formErrors.email ? '#ef4444' : '#e2e8f0'}`,
                          borderRadius: '8px',
                          fontSize: '0.875rem',
                          transition: 'border-color 0.2s ease',
                          fontFamily: 'inherit',
                          backgroundColor: formErrors.email ? '#fef2f2' : 'white'
                        }}
                      />
                      {formErrors.email && (
                        <div style={{color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem'}}>
                          {formErrors.email}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Компания и Страна */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '1rem'
                  }}>
                    <div>
                      <input 
                        name="company" 
                        type="text" 
                        placeholder="Company Name"
                        style={{
                          width: '100%',
                          padding: '1rem 1.25rem',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px',
                          fontSize: '0.875rem',
                          transition: 'border-color 0.2s ease',
                          fontFamily: 'inherit'
                        }}
                      />
                    </div>
                    <div>
                      <select 
                        name="country" 
                        required
                        style={{
                          width: '100%',
                          padding: '1rem 1.25rem',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px',
                          fontSize: '0.875rem',
                          transition: 'border-color 0.2s ease',
                          fontFamily: 'inherit',
                          backgroundColor: 'white'
                        }}
                      >
                        <option value="">Select Country *</option>
                        {countries.map(country => (
                          <option key={country} value={country}>{country}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Monthly Volume */}
                  <div>
                    <select 
                      name="monthlyVolume"
                      style={{
                        width: '100%',
                        padding: '1rem 1.25rem',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        fontSize: '0.875rem',
                        transition: 'border-color 0.2s ease',
                        fontFamily: 'inherit',
                        backgroundColor: 'white'
                      }}
                    >
                      <option value="">Monthly Order Volume</option>
                      <option value="1-100">1-100 orders</option>
                      <option value="101-1000">101-1,000 orders</option>
                      <option value="1001-10000">1,001-10,000 orders</option>
                      <option value="10000+">10,000+ orders</option>
                    </select>
                  </div>

                  {/* Кнопки формы - УЛУЧШЕННЫЕ */}
                  <div style={{
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'center',
                    flexWrap: 'wrap'
                  }}>
                    <button 
                      type="submit"
                      disabled={formStatus === 'sending'}
                      style={{
                        padding: '1rem 2rem',
                        backgroundColor: '#2563eb',
                        color: 'white',
                        fontWeight: '600',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        opacity: formStatus === 'sending' ? 0.7 : 1
                      }}
                    >
                      {formStatus === 'sending' ? 'Processing...' : 'Request Demo'}
                    </button>

                    <a 
                      href={COMPANY_INFO.calendlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        padding: '1rem 1.5rem',
                        border: '1px solid #2563eb',
                        color: '#2563eb',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        fontWeight: '600',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#2563eb';
                        e.currentTarget.style.color = 'white';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#2563eb';
                      }}
                    >
                      Quick Meeting
                    </a>
                  </div>

                  <p style={{
                    color: '#64748b',
                    fontSize: '0.75rem',
                    textAlign: 'center',
                    marginTop: '1rem'
                  }}>
                    By submitting, you agree to our Privacy Policy and Terms of Service
                  </p>
                </form>
              </div>

              {/* Компактный Calendly - УЛУЧШЕННЫЙ */}
              <div style={{
                marginTop: '2rem',
                textAlign: 'center'
              }}>
                <p style={{
                  color: '#64748b',
                  fontSize: '0.875rem',
                  marginBottom: '1rem'
                }}>
                  Prefer to schedule immediately?
                </p>
                <a 
                  href={COMPANY_INFO.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: '#10b981',
                    color: 'white',
                    fontWeight: '600',
                    border: 'none',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                    display: 'inline-block',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#059669';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#10b981';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  Open Calendar
                </a>
              </div>
            </div>

            {/* Правая колонка - КОНТАКТНАЯ ПАНЕЛЬ */}
            <div>
              {/* Контактная информация */}
              <div style={{
                backgroundColor: 'white',
                padding: '2.5rem',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                marginBottom: '2rem',
                boxShadow: '0 10px 25px rgba(0,0,0,0.05)'
              }}>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  marginBottom: '1.5rem',
                  color: '#1e293b'
                }}>
                  Global Headquarters
                </h3>
                
                <div style={{marginBottom: '2rem'}}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '1rem'
                  }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: '#dbeafe',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1rem',
                      color: '#2563eb'
                    }}>
                      📧
                    </div>
                    <div>
                      <div style={{fontSize: '0.875rem', color: '#64748b'}}>Email</div>
                      <a 
                        href={`mailto:${COMPANY_INFO.email}`}
                        style={{
                          color: '#2563eb',
                          textDecoration: 'none',
                          fontWeight: '600'
                        }}
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '1rem'
                  }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: '#dbeafe',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1rem',
                      color: '#2563eb'
                    }}>
                      📞
                    </div>
                    <div>
                      <div style={{fontSize: '0.875rem', color: '#64748b'}}>Phone</div>
                      <a 
                        href={`tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`}
                        style={{
                          color: '#2563eb',
                          textDecoration: 'none',
                          fontWeight: '600'
                        }}
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1rem'
                  }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: '#dbeafe',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1rem',
                      color: '#2563eb'
                    }}>
                      📍
                    </div>
                    <div>
                      <div style={{fontSize: '0.875rem', color: '#64748b'}}>Address</div>
                      <div style={{color: '#1e293b', fontWeight: '500'}}>{COMPANY_INFO.address}</div>
                    </div>
                  </div>
                </div>

                <div style={{
                  padding: '1.5rem',
                  backgroundColor: '#f0f9ff',
                  borderRadius: '12px',
                  border: '1px solid #bae6fd'
                }}>
                  <h4 style={{
                    fontSize: '1rem',
                    fontWeight: '600',
                    marginBottom: '0.5rem',
                    color: '#0369a1'
                  }}>
                    🕒 Support Hours
                  </h4>
                  <p style={{
                    color: '#0c4a6e',
                    fontSize: '0.875rem',
                    margin: 0
                  }}>
                    Monday - Friday: 9:00 - 18:00 (EET)
                    <br />
                    Emergency support: 24/7 for critical issues
                  </p>
                </div>
              </div>

              {/* Офисы */}
              <div style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 25px rgba(0,0,0,0.05)'
              }}>
                <h4 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  marginBottom: '1.5rem',
                  color: '#1e293b'
                }}>
                  Our Locations
                </h4>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}>
                  {[
                    { city: 'Bucharest', country: 'Romania', type: 'Global HQ', flag: '🇷🇴' },
                    { city: 'Berlin', country: 'Germany', type: 'EU Operations', flag: '🇩🇪' },
                    { city: 'New York', country: 'USA', type: 'Americas Sales', flag: '🇺🇸' },
                    { city: 'Singapore', country: 'Singapore', type: 'APAC Hub', flag: '🇸🇬' }
                  ].map((office, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1rem',
                      backgroundColor: '#f8fafc',
                      borderRadius: '12px',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#e2e8f0';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#f8fafc';
                    }}
                    >
                      <div style={{
                        width: '48px',
                        height: '48px',
                        backgroundColor: 'white',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        border: '1px solid #e2e8f0'
                      }}>
                        {office.flag}
                      </div>
                      <div>
                        <div style={{
                          fontSize: '1rem',
                          fontWeight: '600',
                          color: '#1e293b'
                        }}>
                          {office.city}
                        </div>
                        <div style={{
                          fontSize: '0.875rem',
                          color: '#64748b'
                        }}>
                          {office.country} • {office.type}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Отзывы клиентов - УЛУЧШЕННЫЕ */}
      <section style={{
        padding: '5rem 0',
        backgroundColor: 'white'
      }}>
        <div className="container">
          <div style={{
            textAlign: 'center',
            marginBottom: '4rem'
          }}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '1rem',
              color: '#1e293b'
            }}>
              Trusted by Innovators
            </h2>
            <p style={{
              color: '#64748b',
              fontSize: '1.125rem',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              See how industry leaders transform their logistics with Helyot
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            {testimonials.map((testimonial, index) => (
              <div key={index} style={{
                backgroundColor: '#f8fafc',
                padding: '2.5rem',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                position: 'relative'
              }}>
                <div style={{
                  fontSize: '2rem',
                  marginBottom: '1.5rem',
                  color: '#2563eb'
                }}>
                  ★★★★★
                </div>
                <p style={{
                  fontStyle: 'italic',
                  lineHeight: '1.6',
                  marginBottom: '1.5rem',
                  color: '#334155',
                  fontSize: '1rem'
                }}>
                  "{testimonial.text}"
                </p>
                <div>
                  <div style={{
                    color: '#1e293b',
                    fontSize: '1rem',
                    fontWeight: '600'
                  }}>
                    {testimonial.author}
                  </div>
                  <div style={{
                    color: '#64748b',
                    fontSize: '0.875rem'
                  }}>
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ секция */}
      <section style={{backgroundColor: '#f8fafc', padding: '5rem 0'}}>
        <div className="container">
          <div style={{textAlign: 'center', marginBottom: '4rem'}}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '1rem',
              color: '#1e293b'
            }}>
              Frequently Asked Questions
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#64748b',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Everything you need to know about our enterprise solutions
            </p>
          </div>
          
          <div style={{
            maxWidth: '800px',
            margin: '0 auto'
          }}>
            {faqItems.map((faq, index) => (
              <div 
                key={index} 
                style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  padding: '2rem',
                  marginBottom: '1rem',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                }} 
                onClick={() => toggleFaq(index)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
                }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '1rem'
                }}>
                  <h3 style={{
                    fontSize: '1.125rem',
                    fontWeight: '600',
                    color: '#1e293b',
                    margin: 0,
                    flex: 1,
                    lineHeight: '1.4'
                  }}>
                    {faq.question}
                  </h3>
                  <span style={{
                    fontSize: '1.5rem',
                    color: '#2563eb',
                    flexShrink: 0,
                    transition: 'transform 0.2s ease',
                    transform: openFaq === index ? 'rotate(45deg)' : 'rotate(0)'
                  }}>
                    +
                  </span>
                </div>
                <div style={{
                  maxHeight: openFaq === index ? '200px' : '0',
                  overflow: 'hidden',
                  transition: 'max-height 0.3s ease',
                  marginTop: openFaq === index ? '1.5rem' : '0'
                }}>
                  <p style={{
                    color: '#64748b',
                    lineHeight: '1.6',
                    fontSize: '1rem',
                    margin: 0
                  }}>
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Финальный CTA */}
      <section style={{
        background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
        color: 'white',
        padding: '5rem 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <h2 style={{
            fontSize: '3rem',
            fontWeight: '700',
            marginBottom: '1.5rem'
          }}>
            Ready to Transform Your Logistics?
          </h2>
          <p style={{
            fontSize: '1.25rem',
            marginBottom: '2.5rem',
            color: 'rgba(255,255,255,0.9)',
            maxWidth: '600px',
            margin: '0 auto 2.5rem'
          }}>
            Join hundreds of brands scaling their global operations with Helyot
          </p>
          <div style={{
            display: 'flex',
            gap: '1.5rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <a href="#contact-form" style={{
              padding: '1.25rem 2.5rem',
              backgroundColor: 'white',
              color: '#2563eb',
              fontWeight: '600',
              border: 'none',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '1.125rem',
              display: 'inline-block',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              Start Free Trial
            </a>
            <a 
              href="/assets/helyot-enterprise-overview.pdf"
              style={{
                padding: '1.25rem 2.5rem',
                backgroundColor: 'transparent',
                color: 'white',
                fontWeight: '600',
                border: '2px solid white',
                borderRadius: '8px',
                textDecoration: 'none',
                fontSize: '1.125rem',
                display: 'inline-block',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.color = '#2563eb';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'white';
              }}
            >
              Download Overview
            </a>
          </div>
        </div>
      </section>

      {/* Подвал */}
      <footer style={{
        backgroundColor: '#0f172a',
        color: 'white',
        padding: '4rem 0 2rem'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '3rem',
            marginBottom: '3rem'
          }}>
            <div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                marginBottom: '1rem'
              }}>
                HELYOT
              </h3>
              <p style={{
                color: '#94a3b8',
                lineHeight: '1.6',
                fontSize: '0.875rem'
              }}>
                Enterprise-grade logistics infrastructure for global commerce. 
                Powered by AI and real-time data analytics.
              </p>
            </div>
            
            <div>
              <h4 style={{
                fontWeight: '600',
                marginBottom: '1rem',
                fontSize: '1rem'
              }}>
                Solutions
              </h4>
              <div style={{
                color: '#94a3b8',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                fontSize: '0.875rem'
              }}>
                <a href="/fulfillment" style={{color: '#94a3b8', textDecoration: 'none'}}>Fulfillment</a>
                <a href="/warehousing" style={{color: '#94a3b8', textDecoration: 'none'}}>Warehousing</a>
                <a href="/analytics" style={{color: '#94a3b8', textDecoration: 'none'}}>Analytics</a>
                <a href="/integrations" style={{color: '#94a3b8', textDecoration: 'none'}}>Integrations</a>
              </div>
            </div>

            <div>
              <h4 style={{
                fontWeight: '600',
                marginBottom: '1rem',
                fontSize: '1rem'
              }}>
                Company
              </h4>
              <div style={{
                color: '#94a3b8',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                fontSize: '0.875rem'
              }}>
                <a href="/about" style={{color: '#94a3b8', textDecoration: 'none'}}>About</a>
                <a href="/customers" style={{color: '#94a3b8', textDecoration: 'none'}}>Customers</a>
                <a href="/careers" style={{color: '#94a3b8', textDecoration: 'none'}}>Careers</a>
                <a href="/contact" style={{color: '#94a3b8', textDecoration: 'none'}}>Contact</a>
              </div>
            </div>

            <div>
              <h4 style={{
                fontWeight: '600',
                marginBottom: '1rem',
                fontSize: '1rem'
              }}>
                Contact
              </h4>
              <div style={{
                color: '#94a3b8',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                fontSize: '0.875rem'
              }}>
                <div>{COMPANY_INFO.phone}</div>
                <div>{COMPANY_INFO.email}</div>
                <div>{COMPANY_INFO.address}</div>
              </div>
            </div>
          </div>
          
          <div style={{
            borderTop: '1px solid #334155',
            paddingTop: '2rem',
            textAlign: 'center',
            color: '#94a3b8',
            fontSize: '0.875rem'
          }}>
            <p>© 2024 Helyot Technologies. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}