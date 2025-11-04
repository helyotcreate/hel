'use client'

import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'

export default function Industries() {
  const industries = [
    {
      icon: '🛍️',
      title: 'E-commerce & Retail',
      description: 'Complete logistics solutions for online stores and retail brands scaling across Europe.',
      features: [
        'Multi-channel fulfillment (DTC, B2B, Marketplace)',
        'Returns management and reverse logistics',
        'Seasonal demand scaling',
        'International shipping optimization'
      ],
      stats: ['50%', 'Faster delivery times'],
      color: '#3b82f6'
    },
    {
      icon: '🏪',
      title: 'Amazon FBA Sellers',
      description: 'Specialized solutions for Amazon sellers managing FBA and FBM operations across EU marketplaces.',
      features: [
        'Amazon compliance and prep services',
        'Multi-country inventory distribution',
        'FBA inbound shipping management',
        'Storage fee optimization'
      ],
      stats: ['99.9%', 'Compliance rate'],
      color: '#f59e0b'
    },
    {
      icon: '🏭',
      title: 'Manufacturing & Brands',
      description: 'End-to-end supply chain solutions for manufacturers and brand owners expanding in European markets.',
      features: [
        'Raw material to finished goods logistics',
        'B2B distribution network',
        'Customs and trade compliance',
        'Inventory optimization'
      ],
      stats: ['40%', 'Cost reduction'],
      color: '#10b981'
    },
    {
      icon: '💊',
      title: 'Health & Pharmaceuticals',
      description: 'GDP-compliant logistics for healthcare, pharmaceuticals, and medical devices across Europe.',
      features: [
        'Temperature-controlled storage',
        'GDP and regulatory compliance',
        'Batch tracking and serialization',
        'Emergency logistics support'
      ],
      stats: ['24/7', 'Monitoring'],
      color: '#ef4444'
    },
    {
      icon: '💻',
      title: 'Technology & Electronics',
      description: 'Specialized handling for high-value electronics, components, and technology products.',
      features: [
        'ESD-safe handling procedures',
        'High-value goods insurance',
        'Configuration and kitting services',
        'Reverse logistics for returns'
      ],
      stats: ['100%', 'Damage-free handling'],
      color: '#8b5cf6'
    },
    {
      icon: '👔',
      title: 'Fashion & Apparel',
      description: 'Fashion-forward logistics with specialized handling for clothing, accessories, and luxury goods.',
      features: [
        'Hanging garment storage',
        'Quality control and inspection',
        'Seasonal collection management',
        'Sustainable packaging options'
      ],
      stats: ['48h', 'Style changes'],
      color: '#ec4899'
    },
    {
      icon: '🛋️',
      title: 'Home & Furniture',
      description: 'Specialized logistics for bulky items, furniture, and home goods with white-glove delivery options.',
      features: [
        'Oversized item handling',
        'Assembly and installation services',
        'Two-person delivery teams',
        'Returns management for large items'
      ],
      stats: ['98%', 'On-time delivery'],
      color: '#f97316'
    },
    {
      icon: '🎯',
      title: 'Gaming & Entertainment',
      description: 'Rapid fulfillment for gaming, entertainment, and media products with promotional handling.',
      features: [
        'Launch day fulfillment',
        'Collector edition handling',
        'Promotional material inclusion',
        'Digital code distribution'
      ],
      stats: ['Same-day', 'Launch ready'],
      color: '#06b6d4'
    }
  ]

  const solutions = [
    {
      category: 'Fulfillment Excellence',
      items: [
        { icon: '⚡', title: '24-Hour Dispatch', description: 'Same-day processing for urgent orders' },
        { icon: '🎯', title: '99.9% Accuracy', description: 'Near-perfect order accuracy rates' },
        { icon: '🔄', title: 'Returns Processing', description: 'Streamlined returns and exchanges' }
      ]
    },
    {
      category: 'Technology & Integration',
      items: [
        { icon: '🔌', title: 'API Integration', description: 'Seamless system connections' },
        { icon: '📊', title: 'Real-Time Analytics', description: 'Live inventory and performance data' },
        { icon: '🤖', title: 'Automation', description: 'AI-powered process optimization' }
      ]
    },
    {
      category: 'Global Expansion',
      items: [
        { icon: '🌍', title: 'EU Market Access', description: '25+ European countries covered' },
        { icon: '📦', title: 'Cross-Border', description: 'Simplified international shipping' },
        { icon: '💼', title: 'Customs Expertise', description: 'VAT and compliance management' }
      ]
    }
  ]

  const caseStudies = [
    {
      company: 'Fashion Retail Brand',
      industry: 'Fashion & Apparel',
      challenge: 'Scaling from local to pan-European operations with complex inventory needs',
      solution: 'Implemented multi-country fulfillment network with real-time inventory sync',
      results: [
        { value: '+300%', label: 'EU sales growth' },
        { value: '45%', label: 'Lower shipping costs' },
        { value: '48h', label: 'Delivery time' }
      ],
      logo: '👔'
    },
    {
      company: 'Electronics Manufacturer',
      industry: 'Technology & Electronics',
      challenge: 'Complex B2B distribution across Europe with high-value product handling',
      solution: 'Customized supply chain with JIT delivery and specialized packaging',
      results: [
        { value: '60%', label: 'Faster delivery' },
        { value: '99.8%', label: 'Order accuracy' },
        { value: '0%', label: 'Damage rate' }
      ],
      logo: '💻'
    },
    {
      company: 'Amazon Power Seller',
      industry: 'E-commerce',
      challenge: 'Managing FBA across 5 EU marketplaces with compliance requirements',
      solution: 'Centralized inventory management with automated Amazon replenishment',
      results: [
        { value: '+150%', label: 'Storage efficiency' },
        { value: '0', label: 'Amazon penalties' },
        { value: '24h', label: 'Replenishment' }
      ],
      logo: '🏪'
    }
  ]

  const trustBadges = [
    { icon: '⭐', label: 'Industry Experts', color: '#f59e0b' },
    { icon: '🏆', label: 'Award Winning', color: '#3b82f6' },
    { icon: '🔒', label: 'Compliant', color: '#10b981' },
    { icon: '🌍', label: 'Pan-European', color: '#ef4444' },
    { icon: '⚡', label: 'Fast Scaling', color: '#8b5cf6' },
    { icon: '💎', label: 'Premium Service', color: '#ec4899' }
  ]

  return (
    <div className="fade-in">
      <Header />
      
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
        color: 'white',
        padding: '120px 0 80px',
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
              Industry-Specific Logistics
            </h1>
            <p style={{
              fontSize: '1.25rem',
              lineHeight: '1.6',
              color: 'rgba(255,255,255,0.9)',
              marginBottom: '3rem'
            }}>
              Tailored logistics solutions for every industry. From e-commerce to healthcare, 
              we understand your unique challenges and deliver specialized expertise.
            </p>
            
            {/* Industry Stats */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '3rem',
              marginBottom: '3rem',
              flexWrap: 'wrap'
            }}>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: '2rem', fontWeight: '700', color: 'white'}}>8+</div>
                <div style={{fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)'}}>Industries Served</div>
              </div>
              <div style={{height: '40px', width: '1px', backgroundColor: 'rgba(255,255,255,0.3)'}}></div>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: '2rem', fontWeight: '700', color: 'white'}}>25+</div>
                <div style={{fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)'}}>EU Countries</div>
              </div>
              <div style={{height: '40px', width: '1px', backgroundColor: 'rgba(255,255,255,0.3)'}}></div>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: '2rem', fontWeight: '700', color: 'white'}}>150+</div>
                <div style={{fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)'}}>Happy Brands</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              <a href="/contact" style={{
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
              }}>
                Get Industry Solution
              </a>
              <a href="#industries" style={{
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
              }}>
                Explore Industries
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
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
            {trustBadges.map((badge, index) => (
              <div key={index} style={{
                textAlign: 'center',
                padding: '1.5rem 1rem',
                backgroundColor: 'white',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                minWidth: '160px',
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

      {/* Industries Grid - ENTERPRISE DESIGN */}
<section id="industries" style={{backgroundColor: 'white', padding: '5rem 0'}}>
  <div className="container">
    <div style={{textAlign: 'center', marginBottom: '4rem'}}>
      <h2 style={{
        fontSize: '2.5rem',
        fontWeight: '700',
        marginBottom: '1rem',
        color: '#1e293b'
      }}>
        Enterprise Industry Solutions
      </h2>
      <p style={{
        fontSize: '1.125rem',
        color: '#64748b',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        Tailored logistics infrastructure for industry leaders
      </p>
    </div>

    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
      gap: '1.5rem'
    }}>
      {industries.map((industry, index) => (
        <div key={index} style={{
          background: 'white',
          borderRadius: '16px',
          padding: '0',
          transition: 'all 0.3s ease',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0',
          overflow: 'hidden',
          position: 'relative'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.12)';
          e.currentTarget.style.borderColor = '#3b82f6';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
          e.currentTarget.style.borderColor = '#e2e8f0';
        }}>
          
          {/* Header with Accent Bar */}
          <div style={{
            padding: '2rem 2rem 1.5rem',
            position: 'relative',
            borderBottom: '1px solid #f1f5f9'
          }}>
            <div style={{
              position: 'absolute',
              top: '0',
              left: '0',
              width: '4px',
              height: '100%',
              backgroundColor: '#3b82f6'
            }}></div>
            
            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1rem'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                backgroundColor: '#f8fafc',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                border: '1px solid #e2e8f0',
                color: '#1e293b'
              }}>
                {industry.icon}
              </div>
              
              <div style={{flex: 1}}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  margin: '0 0 0.5rem 0',
                  color: '#1e293b'
                }}>
                  {industry.title}
                </h3>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.25rem 0.75rem',
                  backgroundColor: '#f1f5f9',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  color: '#475569',
                  fontWeight: '500'
                }}>
                  <div style={{
                    width: '6px',
                    height: '6px',
                    backgroundColor: '#10b981',
                    borderRadius: '50%'
                  }}></div>
                  Enterprise Grade
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div style={{padding: '1.5rem 2rem 2rem'}}>
            <p style={{
              color: '#64748b',
              lineHeight: '1.6',
              fontSize: '0.875rem',
              marginBottom: '1.5rem'
            }}>
              {industry.description}
            </p>

            {/* Key Metrics */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '1.5rem',
              padding: '1rem',
              backgroundColor: '#f8fafc',
              borderRadius: '8px',
              border: '1px solid #e2e8f0'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  backgroundColor: '#3b82f6',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.875rem',
                  color: 'white',
                  fontWeight: '600'
                }}>
                  📈
                </div>
                <div>
                  <div style={{
                    fontSize: '1.125rem',
                    fontWeight: '700',
                    color: '#1e293b',
                    lineHeight: '1'
                  }}>
                    {industry.stats[0]}
                  </div>
                  <div style={{
                    fontSize: '0.75rem',
                    color: '#64748b'
                  }}>
                    {industry.stats[1]}
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              marginBottom: '2rem'
            }}>
              {industry.features.map((feature, featureIndex) => (
                <div key={featureIndex} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  padding: '0.75rem',
                  fontSize: '0.875rem',
                  color: '#475569',
                  lineHeight: '1.4'
                }}>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    backgroundColor: '#f1f5f9',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    color: '#3b82f6',
                    fontWeight: '600',
                    flexShrink: 0,
                    marginTop: '0.125rem'
                  }}>
                    ✓
                  </div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem'
            }}>
              <a href="/contact" style={{
                flex: 1,
                padding: '0.75rem 1.5rem',
                backgroundColor: '#3b82f6',
                color: 'white',
                fontWeight: '600',
                border: 'none',
                borderRadius: '8px',
                textDecoration: 'none',
                fontSize: '0.875rem',
                textAlign: 'center',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#2563eb';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#3b82f6';
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                Request Solution Brief
              </a>
              
              <a href={`/contact?industry=${industry.title.toLowerCase().replace(/\s+/g, '-')}`} 
                 style={{
                   padding: '0.75rem',
                   backgroundColor: 'transparent',
                   color: '#64748b',
                   border: '1px solid #e2e8f0',
                   borderRadius: '8px',
                   textDecoration: 'none',
                   fontSize: '0.875rem',
                   transition: 'all 0.2s ease',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center'
                 }}
                 onMouseEnter={(e) => {
                   e.currentTarget.style.backgroundColor = '#f8fafc';
                   e.currentTarget.style.color = '#3b82f6';
                   e.currentTarget.style.borderColor = '#3b82f6';
                 }}
                 onMouseLeave={(e) => {
                   e.currentTarget.style.backgroundColor = 'transparent';
                   e.currentTarget.style.color = '#64748b';
                   e.currentTarget.style.borderColor = '#e2e8f0';
                 }}>
                <span style={{fontSize: '1rem'}}>💬</span>
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Enterprise Trust Bar */}
    <div style={{
      marginTop: '4rem',
      padding: '2rem',
      backgroundColor: '#f8fafc',
      borderRadius: '12px',
      border: '1px solid #e2e8f0',
      textAlign: 'center'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '3rem',
        flexWrap: 'wrap'
      }}>
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: '2rem', fontWeight: '700', color: '#1e293b'}}>99.9%</div>
          <div style={{fontSize: '0.875rem', color: '#64748b'}}>Service Uptime</div>
        </div>
        <div style={{height: '40px', width: '1px', backgroundColor: '#e2e8f0'}}></div>
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: '2rem', fontWeight: '700', color: '#1e293b'}}>ISO 27001</div>
          <div style={{fontSize: '0.875rem', color: '#64748b'}}>Certified</div>
        </div>
        <div style={{height: '40px', width: '1px', backgroundColor: '#e2e8f0'}}></div>
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: '2rem', fontWeight: '700', color: '#1e293b'}}>24/7</div>
          <div style={{fontSize: '0.875rem', color: '#64748b'}}>Enterprise Support</div>
        </div>
        <div style={{height: '40px', width: '1px', backgroundColor: '#e2e8f0'}}></div>
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: '2rem', fontWeight: '700', color: '#1e293b'}}>SLA</div>
          <div style={{fontSize: '0.875rem', color: '#64748b'}}>Guaranteed</div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Comprehensive Solutions */}
      <section style={{backgroundColor: '#f8fafc', padding: '5rem 0'}}>
        <div className="container">
          <div style={{textAlign: 'center', marginBottom: '4rem'}}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '1rem',
              color: '#1e293b'
            }}>
              Comprehensive Solutions
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#64748b',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              End-to-end logistics capabilities tailored to your industry needs
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {solutions.map((solution, index) => (
              <div key={index} style={{
                backgroundColor: 'white',
                borderRadius: '16px',
                padding: '2.5rem',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
              }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  marginBottom: '1.5rem',
                  color: '#1e293b',
                  textAlign: 'center'
                }}>
                  {solution.category}
                </h3>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem'
                }}>
                  {solution.items.map((item, itemIndex) => (
                    <div key={itemIndex} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '1rem',
                      padding: '1.25rem',
                      backgroundColor: '#f8fafc',
                      borderRadius: '12px',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#e2e8f0';
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#f8fafc';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}>
                      <div style={{
                        fontSize: '1.75rem',
                        opacity: '0.9'
                      }}>
                        {item.icon}
                      </div>
                      <div style={{flex: 1}}>
                        <div style={{
                          fontWeight: '600',
                          color: '#1e293b',
                          marginBottom: '0.5rem',
                          fontSize: '1rem'
                        }}>
                          {item.title}
                        </div>
                        <div style={{
                          fontSize: '0.875rem',
                          color: '#64748b',
                          lineHeight: '1.5'
                        }}>
                          {item.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories - FIXED */}
      <section style={{backgroundColor: 'white', padding: '5rem 0'}}>
        <div className="container">
          <div style={{textAlign: 'center', marginBottom: '4rem'}}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '1rem',
              color: '#1e293b'
            }}>
              Success Stories
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#64748b',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Real results for businesses across different industries
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem'
          }}>
            {caseStudies.map((caseStudy, index) => (
              <div key={index} style={{
                backgroundColor: '#f8fafc',
                borderRadius: '16px',
                padding: '2.5rem',
                border: '1px solid #e2e8f0',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                height: '100%'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                  }}>
                    {caseStudy.logo}
                  </div>
                  <div>
                    <div style={{
                      fontWeight: '700',
                      color: '#1e293b',
                      fontSize: '1.125rem'
                    }}>
                      {caseStudy.company}
                    </div>
                    <div style={{
                      color: '#64748b',
                      fontSize: '0.875rem'
                    }}>
                      {caseStudy.industry}
                    </div>
                  </div>
                </div>

                <div style={{marginBottom: '1.5rem', flex: 1}}>
                  <h4 style={{
                    fontWeight: '600',
                    color: '#1e293b',
                    marginBottom: '0.5rem',
                    fontSize: '0.875rem'
                  }}>
                    Challenge
                  </h4>
                  <p style={{
                    color: '#64748b',
                    fontSize: '0.875rem',
                    lineHeight: '1.5',
                    marginBottom: '1rem'
                  }}>
                    {caseStudy.challenge}
                  </p>

                  <h4 style={{
                    fontWeight: '600',
                    color: '#1e293b',
                    marginBottom: '0.5rem',
                    fontSize: '0.875rem'
                  }}>
                    Solution
                  </h4>
                  <p style={{
                    color: '#64748b',
                    fontSize: '0.875rem',
                    lineHeight: '1.5'
                  }}>
                    {caseStudy.solution}
                  </p>
                </div>

                <div>
                  <h4 style={{
                    fontWeight: '600',
                    color: '#1e293b',
                    marginBottom: '1rem',
                    fontSize: '0.875rem'
                  }}>
                    Results
                  </h4>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '0.75rem'
                  }}>
                    {caseStudy.results.map((result, resultIndex) => (
                      <div key={resultIndex} style={{
                        textAlign: 'center',
                        padding: '1rem 0.5rem',
                        backgroundColor: 'white',
                        borderRadius: '8px',
                        border: '1px solid #e2e8f0'
                      }}>
                        <div style={{
                          fontWeight: '700',
                          color: '#3b82f6',
                          fontSize: '1rem',
                          marginBottom: '0.25rem',
                          lineHeight: '1.2'
                        }}>
                          {result.value}
                        </div>
                        <div style={{
                          fontSize: '0.75rem',
                          color: '#64748b',
                          lineHeight: '1.2'
                        }}>
                          {result.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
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
            Ready to Transform Your Industry Logistics?
          </h2>
          <p style={{
            fontSize: '1.25rem',
            marginBottom: '2.5rem',
            color: 'rgba(255,255,255,0.9)',
            maxWidth: '600px',
            margin: '0 auto 2.5rem'
          }}>
            Get a customized logistics solution designed specifically for your industry challenges
          </p>
          <div style={{
            display: 'flex',
            gap: '1.5rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <a href="/contact" style={{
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
            }}>
              Get Industry Consultation
            </a>
            <a href="tel:+40312345678" style={{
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
            }}>
              +40 312 345 678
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
              <span>Industry Specialists</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <span>✓</span>
              <span>Custom Solutions</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <span>✓</span>
              <span>Proven Results</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}