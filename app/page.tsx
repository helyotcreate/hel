'use client'

import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'

export default function Home() {
  return (
    <div className="fade-in">
      <Header />
      
      {/* 1. Hero Section - IMPROVED */}
      <section style={{
        background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
        color: 'white',
        padding: '120px 0 80px',
        position: 'relative'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '60px',
            alignItems: 'center'
          }}>
            <div>
              <h1 style={{
                fontSize: '3.5rem',
                fontWeight: '700',
                marginBottom: '1.5rem',
                lineHeight: '1.1',
                letterSpacing: '-0.02em',
                color: 'white'
              }}>
                Enterprise Logistics for European E-commerce
              </h1>
              <p style={{
                fontSize: '1.25rem',
                marginBottom: '2.5rem',
                color: 'rgba(255,255,255,0.9)',
                lineHeight: '1.6'
              }}>
                AI-powered fulfillment from Romania. Fast delivery across Europe, 
                seamless marketplace integration, and dedicated account management.
              </p>
              <div style={{
                display: 'flex',
                gap: '1rem',
                flexWrap: 'wrap',
                alignItems: 'center'
              }}>
                <a href="/contact" style={{
                  padding: '1rem 2rem',
                  fontSize: '1.1rem',
                  backgroundColor: 'white',
                  color: '#2563eb',
                  fontWeight: '600',
                  border: 'none',
                  borderRadius: '8px',
                  textDecoration: 'none',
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
                }}>
                  Start Partnership
                </a>
                <a href="#services" style={{
                  padding: '1rem 2rem',
                  fontSize: '1.1rem',
                  backgroundColor: 'transparent',
                  color: 'white',
                  fontWeight: '600',
                  border: '2px solid white',
                  borderRadius: '8px',
                  textDecoration: 'none',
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
                }}>
                  Our Services
                </a>
              </div>
              
              {/* Trust indicators */}
              <div style={{
                display: 'flex',
                gap: '2rem',
                marginTop: '3rem',
                alignItems: 'center'
              }}>
                <div style={{textAlign: 'center'}}>
                  <div style={{fontSize: '2rem', fontWeight: '700', color: 'white'}}>24-48h</div>
                  <div style={{fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)'}}>EU Delivery</div>
                </div>
                <div style={{height: '40px', width: '1px', backgroundColor: 'rgba(255,255,255,0.3)'}}></div>
                <div style={{textAlign: 'center'}}>
                  <div style={{fontSize: '2rem', fontWeight: '700', color: 'white'}}>0%</div>
                  <div style={{fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)'}}>Amazon Errors</div>
                </div>
                <div style={{height: '40px', width: '1px', backgroundColor: 'rgba(255,255,255,0.3)'}}></div>
                <div style={{textAlign: 'center'}}>
                  <div style={{fontSize: '2rem', fontWeight: '700', color: 'white'}}>150+</div>
                  <div style={{fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)'}}>Happy Clients</div>
                </div>
              </div>
            </div>
            
            {/* Hero Visual - IMPROVED */}
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '20px',
              padding: '2rem',
              border: '1px solid rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginBottom: '1rem'
              }}>
                {[
                  {icon: '📦', label: 'Fulfillment', color: '#3b82f6'},
                  {icon: '🏪', label: 'Storage', color: '#10b981'}, 
                  {icon: '🛒', label: 'Amazon FBA', color: '#f59e0b'},
                  {icon: '🚚', label: 'EU Delivery', color: '#ef4444'}
                ].map((service, index) => (
                  <div key={index} style={{
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    padding: '1.5rem 1rem',
                    textAlign: 'center',
                    color: 'white',
                    border: '1px solid rgba(255,255,255,0.2)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                  }}>
                    <div style={{
                      fontSize: '2rem',
                      marginBottom: '0.75rem',
                      opacity: '0.9'
                    }}>
                      {service.icon}
                    </div>
                    <div style={{fontSize: '0.875rem', fontWeight: '600'}}>{service.label}</div>
                  </div>
                ))}
              </div>
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '12px',
                padding: '1.5rem',
                textAlign: 'center',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.2)'
              }}>
                <div style={{fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)', marginBottom: '0.5rem'}}>
                  Average Order Processing Time
                </div>
                <div style={{fontSize: '1.5rem', fontWeight: '700', color: 'white'}}>3.2 hours</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Badges - COMPLETELY REDESIGNED */}
      <section style={{
        backgroundColor: '#f8fafc',
        padding: '3rem 0',
        borderBottom: '1px solid #e2e8f0'
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'nowrap',
            gap: '1rem',
            overflowX: 'auto',
            padding: '1rem 0'
          }}>
            {[
              {icon: '⭐', label: 'Top Rated', color: '#f59e0b'},
              {icon: '🛡️', label: 'Insured Goods', color: '#10b981'},
              {icon: '⚡', label: 'Fast Delivery', color: '#3b82f6'},
              {icon: '🔒', label: 'Secure', color: '#ef4444'},
              {icon: '📊', label: 'Real-time Tracking', color: '#8b5cf6'},
              {icon: '🚀', label: 'Quick Setup', color: '#ec4899'},
              {icon: '💎', label: 'Premium Quality', color: '#06b6d4'},
              {icon: '🌍', label: 'Global Reach', color: '#84cc16'}
            ].map((badge, index) => (
              <div key={index} style={{
                textAlign: 'center',
                padding: '1.5rem 1rem',
                backgroundColor: 'white',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                minWidth: '140px',
                flexShrink: 0,
                transition: 'all 0.3s ease',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                e.currentTarget.style.borderColor = badge.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
                e.currentTarget.style.borderColor = '#e2e8f0';
              }}>
                <div style={{
                  fontSize: '2rem',
                  marginBottom: '0.75rem',
                  opacity: '0.9'
                }}>
                  {badge.icon}
                </div>
                <div style={{
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: '#1e293b'
                }}>
                  {badge.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Client Segments */}
      <section style={{backgroundColor: 'white', padding: '5rem 0'}}>
        <div className="container">
          <div style={{textAlign: 'center', marginBottom: '4rem'}}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '1rem',
              color: '#1e293b'
            }}>
              Solutions for Every Business
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#64748b',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Helping businesses of all scales succeed in European markets
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {[
              {
                icon: '🛒',
                title: 'E-commerce Stores',
                description: 'Online stores scaling across Europe',
                features: ['Shopify/WooCommerce Integration', 'Multi-channel Sales', 'Returns Management']
              },
              {
                icon: '📱',
                title: 'Amazon Sellers',
                description: 'FBA and FBM sellers on European marketplaces',
                features: ['Amazon FBA Prep', 'Compliance Checks', 'Fulfillment Center Shipping']
              },
              {
                icon: '🏭',
                title: 'Manufacturers',
                description: 'Brands seeking EU distribution',
                features: ['Customs Clearance', 'Warehouse Logistics', 'B2B Distribution']
              },
              {
                icon: '🚀',
                title: 'Startups',
                description: 'Fast-growing companies with European ambitions',
                features: ['Flexible Pricing', 'Quick Start', 'Scalable Solutions']
              },
              {
                icon: '🌍',
                title: 'International Companies',
                description: 'Large businesses with global operations',
                features: ['Multi-language Support', 'Complex Logistics', 'DDP Shipping']
              },
              {
                icon: '📦',
                title: 'Dropshipping',
                description: 'Dropshipping business models',
                features: ['Direct Shipping', 'Branding Services', 'Order Consolidation']
              }
            ].map((segment, index) => (
              <div key={index} style={{
                border: '1px solid #e2e8f0',
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '2rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
              }}>
                <div style={{
                  fontSize: '2.5rem',
                  marginBottom: '1.5rem',
                  opacity: '0.8'
                }}>
                  {segment.icon}
                </div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.75rem',
                  color: '#1e293b'
                }}>
                  {segment.title}
                </h3>
                <p style={{
                  color: '#64748b',
                  lineHeight: '1.6',
                  marginBottom: '1rem'
                }}>
                  {segment.description}
                </p>
                <ul style={{
                  color: '#64748b',
                  fontSize: '0.875rem',
                  lineHeight: '1.5'
                }}>
                  {segment.features.map((feature, i) => (
                    <li key={i} style={{marginBottom: '0.5rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem'}}>
                      <span style={{color: '#3b82f6'}}>•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Romania - WITH IMPROVED MAP VISIBILITY */}
      <section style={{
        backgroundColor: '#f1f5f9',
        color: '#1e293b',
        padding: '5rem 0'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4rem',
            alignItems: 'center'
          }}>
            <div>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                marginBottom: '1.5rem',
                lineHeight: '1.2'
              }}>
                Strategic Location: Why Romania?
              </h2>
              <p style={{
                fontSize: '1.125rem',
                color: '#64748b',
                lineHeight: '1.6',
                marginBottom: '2rem'
              }}>
                Central European hub for efficient distribution across the continent
              </p>
              
              <div style={{
                display: 'grid',
                gap: '1.5rem'
              }}>
                {[
                  {icon: '📍', title: 'Central Location', desc: 'Fast delivery to Germany, France, Italy within 1-3 days'},
                  {icon: '💰', title: 'Cost Efficiency', desc: 'Save up to 40% compared to Western Europe operations'},
                  {icon: '🏗️', title: 'Modern Infrastructure', desc: 'Class A warehouses with climate control and security'},
                  {icon: '🇪🇺', title: 'EU Market Access', desc: 'Streamlined customs and EU trade regulations'}
                ].map((item, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1rem'
                  }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      backgroundColor: 'white',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.25rem',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      flexShrink: 0
                    }}>
                      {item.icon}
                    </div>
                    <div>
                      <h4 style={{
                        fontSize: '1.125rem',
                        fontWeight: '600',
                        marginBottom: '0.5rem',
                        color: '#1e293b'
                      }}>
                        {item.title}
                      </h4>
                      <p style={{color: '#64748b', fontSize: '0.875rem', lineHeight: '1.5'}}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* IMPROVED Map Visualization - MORE VISIBLE */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '2rem',
              border: '1px solid #e2e8f0',
              position: 'relative',
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
            }}>
              <div style={{
                height: '350px',
                background: 'linear-gradient(145deg, #f8fafc, #e2e8f0)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
                position: 'relative',
                overflow: 'hidden',
                border: '1px solid #cbd5e1'
              }}>
                {/* Enhanced EU Map with Romania Highlight */}
                <div style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)'
                }}>
                  
                  {/* Europe Outline - More Visible */}
                  <div style={{
                    position: 'absolute',
                    top: '15%',
                    left: '15%',
                    right: '15%',
                    bottom: '15%',
                    border: '3px solid #94a3b8',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}></div>
                  
                  {/* Romania Highlight - More Prominent */}
                  <div style={{
                    position: 'absolute',
                    top: '42%',
                    left: '52%',
                    width: '80px',
                    height: '50px',
                    backgroundColor: '#3b82f6',
                    border: '3px solid #1d4ed8',
                    borderRadius: '6px',
                    animation: 'pulse 2s infinite',
                    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)',
                    zIndex: 10
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      color: 'white',
                      fontWeight: '700',
                      fontSize: '0.7rem'
                    }}>
                      RO
                    </div>
                  </div>
                  
                  {/* Romania Label */}
                  <div style={{
                    position: 'absolute',
                    top: '42%',
                    left: '52%',
                    transform: 'translateX(90%)',
                    backgroundColor: 'white',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    color: '#1e293b',
                    fontWeight: '700',
                    fontSize: '0.75rem',
                    whiteSpace: 'nowrap',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    zIndex: 11
                  }}>
                    🇷🇴 Romania HQ
                  </div>
                  
                  {/* Delivery Routes - More Visible */}
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '60%',
                    width: '60px',
                    height: '2px',
                    backgroundColor: '#10b981',
                    transform: 'rotate(0deg)'
                  }}></div>
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '60%',
                    width: '12px',
                    height: '12px',
                    borderRight: '3px solid #10b981',
                    borderTop: '3px solid #10b981',
                    transform: 'rotate(45deg)',
                    marginLeft: '55px',
                    marginTop: '-5px'
                  }}></div>
                  
                  <div style={{
                    position: 'absolute',
                    top: '35%',
                    left: '55%',
                    width: '50px',
                    height: '2px',
                    backgroundColor: '#f59e0b',
                    transform: 'rotate(-45deg)'
                  }}></div>
                  <div style={{
                    position: 'absolute',
                    top: '35%',
                    left: '55%',
                    width: '12px',
                    height: '12px',
                    borderRight: '3px solid #f59e0b',
                    borderTop: '3px solid #f59e0b',
                    transform: 'rotate(135deg)',
                    marginLeft: '45px',
                    marginTop: '3px'
                  }}></div>
                  
                  <div style={{
                    position: 'absolute',
                    top: '60%',
                    left: '55%',
                    width: '50px',
                    height: '2px',
                    backgroundColor: '#ef4444',
                    transform: 'rotate(45deg)'
                  }}></div>
                  <div style={{
                    position: 'absolute',
                    top: '60%',
                    left: '55%',
                    width: '12px',
                    height: '12px',
                    borderRight: '3px solid #ef4444',
                    borderTop: '3px solid #ef4444',
                    transform: 'rotate(45deg)',
                    marginLeft: '45px',
                    marginTop: '-5px'
                  }}></div>
                  
                  {/* Region Labels - More Visible */}
                  <div style={{
                    position: 'absolute',
                    top: '20%',
                    left: '25%',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    color: '#10b981',
                    backgroundColor: 'white',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}>Western Europe</div>
                  
                  <div style={{
                    position: 'absolute',
                    top: '65%',
                    left: '25%',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    color: '#ef4444',
                    backgroundColor: 'white',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}>Southern Europe</div>
                  
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '75%',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    color: '#3b82f6',
                    backgroundColor: 'white',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}>Eastern Europe</div>
                </div>
              </div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1rem',
                fontSize: '0.875rem'
              }}>
                <div style={{
                  textAlign: 'center',
                  padding: '0.75rem',
                  backgroundColor: '#f0f9ff',
                  borderRadius: '8px',
                  border: '1px solid #bae6fd'
                }}>
                  <div style={{fontWeight: '700', color: '#0369a1'}}>🇩🇪 Germany</div>
                  <div style={{color: '#0c4a6e', fontSize: '0.75rem'}}>24-48 hours</div>
                </div>
                <div style={{
                  textAlign: 'center',
                  padding: '0.75rem',
                  backgroundColor: '#fffbeb',
                  borderRadius: '8px',
                  border: '1px solid #fed7aa'
                }}>
                  <div style={{fontWeight: '700', color: '#92400e'}}>🇫🇷 France</div>
                  <div style={{color: '#78350f', fontSize: '0.75rem'}}>24-72 hours</div>
                </div>
                <div style={{
                  textAlign: 'center',
                  padding: '0.75rem',
                  backgroundColor: '#fef2f2',
                  borderRadius: '8px',
                  border: '1px solid #fecaca'
                }}>
                  <div style={{fontWeight: '700', color: '#991b1b'}}>🇮🇹 Italy</div>
                  <div style={{color: '#7f1d1d', fontSize: '0.75rem'}}>48-72 hours</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. How We Work - COMPACT REDESIGN */}
      <section style={{backgroundColor: 'white', padding: '5rem 0'}}>
        <div className="container">
          <div style={{textAlign: 'center', marginBottom: '4rem'}}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '1rem',
              color: '#1e293b'
            }}>
              How We Deliver Excellence
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#64748b',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              5-step process to seamless European logistics
            </p>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '1rem',
            position: 'relative',
            maxWidth: '1000px',
            margin: '0 auto'
          }}>
            {/* Connecting line */}
            <div style={{
              position: 'absolute',
              top: '40px',
              left: '10%',
              right: '10%',
              height: '2px',
              backgroundColor: '#e2e8f0',
              zIndex: 1
            }}></div>

            {[
              {
                step: '1',
                icon: '📞',
                title: 'Consultation',
                description: 'Business analysis'
              },
              {
                step: '2',
                icon: '🔌',
                title: 'Integration',
                description: 'System connection'
              },
              {
                step: '3',
                icon: '🧪',
                title: 'Testing',
                description: 'Trial shipments'
              },
              {
                step: '4',
                icon: '🚀',
                title: 'Launch',
                description: 'Regular operations'
              },
              {
                step: '5',
                icon: '📊',
                title: 'Analytics',
                description: 'Process optimization'
              }
            ].map((step, index) => (
              <div key={index} style={{
                textAlign: 'center',
                padding: '0 0.5rem',
                position: 'relative',
                zIndex: 2,
                flex: 1
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  backgroundColor: 'white',
                  border: '2px solid #3b82f6',
                  borderRadius: '50%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem',
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#3b82f6',
                  position: 'relative',
                  boxShadow: '0 4px 12px rgba(59, 130, 246, 0.2)'
                }}>
                  <div style={{fontSize: '1.25rem', marginBottom: '0.25rem'}}>
                    {step.icon}
                  </div>
                  <div style={{
                    fontSize: '0.875rem',
                    fontWeight: '600'
                  }}>
                    {step.step}
                  </div>
                </div>
                <h3 style={{
                  fontSize: '1rem',
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  color: '#1e293b'
                }}>
                  {step.title}
                </h3>
                <p style={{
                  color: '#64748b',
                  fontSize: '0.875rem',
                  lineHeight: '1.4'
                }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Integrations Showcase - Single Row */}
      <section style={{
        backgroundColor: '#f8fafc',
        padding: '4rem 0'
      }}>
        <div className="container">
          <div style={{textAlign: 'center', marginBottom: '3rem'}}>
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '700',
              marginBottom: '1rem',
              color: '#1e293b'
            }}>
              Seamless System Integration
            </h2>
            <p style={{
              fontSize: '1rem',
              color: '#64748b',
              maxWidth: '500px',
              margin: '0 auto'
            }}>
              Connect with all major platforms in 24 hours
            </p>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '2rem'
          }}>
            {[
              {name: 'Amazon', icon: '📦', color: '#ff9900'},
              {name: 'Shopify', icon: '🛍️', color: '#95bf47'},
              {name: 'WooCommerce', icon: '🛒', color: '#96588a'},
              {name: 'eBay', icon: '🏷️', color: '#0064d2'},
              {name: 'Magento', icon: '⚡', color: '#f26322'},
              {name: 'API', icon: '🔌', color: '#3b82f6'}
            ].map((platform, index) => (
              <div key={index} style={{
                textAlign: 'center',
                padding: '2rem 1.5rem',
                backgroundColor: 'white',
                borderRadius: '12px',
                border: `2px solid ${platform.color}20`,
                transition: 'all 0.3s ease',
                minWidth: '140px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = `0 12px 30px ${platform.color}40`;
                e.currentTarget.style.borderColor = platform.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
                e.currentTarget.style.borderColor = `${platform.color}20`;
              }}>
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1rem',
                  opacity: '0.9'
                }}>
                  {platform.icon}
                </div>
                <div style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  color: '#1e293b'
                }}>
                  {platform.name}
                </div>
              </div>
            ))}
          </div>

          <div style={{textAlign: 'center', marginTop: '3rem'}}>
            <a href="/contact" style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: 'transparent',
              color: '#3b82f6',
              border: '2px solid #3b82f6',
              borderRadius: '6px',
              textDecoration: 'none',
              display: 'inline-block',
              fontWeight: '600',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#3b82f6';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#3b82f6';
            }}>
              Explore All Integrations
            </a>
          </div>
        </div>
      </section>

      {/* 7. Services Highlight */}
      <section style={{backgroundColor: 'white', padding: '5rem 0'}} id="services">
        <div className="container">
          <div style={{textAlign: 'center', marginBottom: '4rem'}}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '1rem',
              color: '#1e293b'
            }}>
              Core Services
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#64748b',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              End-to-end logistics solutions for European expansion
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {[
              {
                icon: '🚚',
                title: 'Fulfillment Operations',
                description: 'Complete order processing across Europe',
                features: ['Receiving & Storage', '24-Hour Picking', 'Marketplace Integration']
              },
              {
                icon: '🏪',
                title: 'Storage & Inventory',
                description: 'Smart warehousing with real-time control',
                features: ['WMS System', 'Photo Reports', 'Auto Notifications']
              },
              {
                icon: '📦',
                title: 'Amazon Compliance',
                description: 'Product preparation for Amazon FBA/FBM',
                features: ['FNSKU Labeling', 'Product Inspection', 'FC Shipping']
              },
              {
                icon: '🏷️',
                title: 'Product Customization',
                description: 'Branding and package customization',
                features: ['Branded Stickers', 'QR Codes', 'Promo Kits']
              },
              {
                icon: '🌍',
                title: 'Cross-Border Shipping',
                description: 'Shipping from Asia and other regions to EU',
                features: ['Cargo Consolidation', 'Customs Clearance', 'DDP/DAP Shipping']
              },
              {
                icon: '🔄',
                title: 'Returns Management',
                description: 'Returns processing and remarketing',
                features: ['Product Inspection', 'Photo Documentation', 'Resale Services']
              }
            ].map((service, index) => (
              <div key={index} style={{
                border: '1px solid #e2e8f0',
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '2rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
              }}>
                <div style={{
                  fontSize: '2.5rem',
                  marginBottom: '1.5rem',
                  opacity: '0.8'
                }}>
                  {service.icon}
                </div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.75rem',
                  color: '#1e293b'
                }}>
                  {service.title}
                </h3>
                <p style={{
                  color: '#64748b',
                  lineHeight: '1.6',
                  marginBottom: '1.5rem'
                }}>
                  {service.description}
                </p>
                <ul style={{
                  color: '#64748b',
                  fontSize: '0.875rem',
                  lineHeight: '1.5'
                }}>
                  {service.features.map((feature, i) => (
                    <li key={i} style={{marginBottom: '0.5rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem'}}>
                      <span style={{color: '#3b82f6'}}>•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final CTA - Updated Color Scheme */}
      <section style={{
        background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
        color: 'white',
        padding: '5rem 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            marginBottom: '1.5rem'
          }}>
            Ready to Scale in Europe?
          </h2>
          <p style={{
            fontSize: '1.25rem',
            marginBottom: '2.5rem',
            color: 'rgba(255,255,255,0.9)',
            maxWidth: '600px',
            margin: '0 auto 2.5rem'
          }}>
            Get a free consultation and custom pricing for your business
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <a href="/contact" style={{
              padding: '1rem 2.5rem',
              fontSize: '1.1rem',
              backgroundColor: 'white',
              color: '#2563eb',
              fontWeight: '600',
              border: 'none',
              borderRadius: '8px',
              textDecoration: 'none',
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
            }}>
              Get Custom Quote
            </a>
            <a href="tel:+40312345678" style={{
              padding: '1rem 2.5rem',
              fontSize: '1.1rem',
              backgroundColor: 'transparent',
              color: 'white',
              fontWeight: '600',
              border: '2px solid white',
              borderRadius: '8px',
              textDecoration: 'none',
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
            }}>
              Call Us Now
            </a>
          </div>
          
          {/* Trust elements */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            marginTop: '3rem',
            fontSize: '0.875rem',
            color: 'rgba(255,255,255,0.8)',
            flexWrap: 'wrap'
          }}>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <span>✓</span>
              <span>Free Consultation</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <span>✓</span>
              <span>Quote in 24 Hours</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <span>✓</span>
              <span>No Obligations</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}