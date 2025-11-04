'use client'

import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'

export default function Services() {
  const services = [
    {
      icon: '🚀',
      title: 'Fulfillment Operations',
      description: 'Fast, precise, scalable fulfillment across Europe. Мы берем на себя всё — от приёмки до доставки клиенту.',
      features: [
        'Приёмка и размещение товаров',
        'Подготовка и упаковка заказов', 
        'Отправка через партнёров (DHL, DPD, GLS)',
        'Интеграция с Amazon, Shopify, WooCommerce'
      ],
      color: '#3b82f6'
    },
    {
      icon: '🏪',
      title: 'Storage & Inventory Management',
      description: 'Smart warehousing powered by real-time WMS. Современный склад в Румынии с прозрачным контролем остатков.',
      features: [
        'Сканирование, маркировка, фото-отчёты',
        'Контроль партий и серий',
        'Автоматические уведомления о запасах',
        'Реальный времени контроль остатков'
      ],
      color: '#10b981'
    },
    {
      icon: '📱',
      title: 'Amazon & Marketplace Compliance',
      description: 'We prepare your goods for Amazon FBA, FBM & other EU platforms. Никаких штрафов от Amazon.',
      features: [
        'Проверку и подготовку FNSKU, EAN, CE',
        'Переупаковку и инспекцию',
        'Отправку на склады Amazon EU',
        'Соответствие требованиям маркетплейсов'
      ],
      color: '#f59e0b'
    },
    {
      icon: '🏷️',
      title: 'Product Customization & Labeling',
      description: 'From neutral packaging to full branding. Для брендов, которые хотят выделиться на полке.',
      features: [
        'Брендированные наклейки, QR-коды, инструкции',
        'Комплектация наборов, промо-наборы',
        'Упаковка под стандарты ЕС',
        'Полная кастомизация под бренд'
      ],
      color: '#8b5cf6'
    },
    {
      icon: '🌍',
      title: 'Cross-Border Shipping & Customs',
      description: 'Asia to EU — made simple. Организуем доставку из Азии, Турции, США и других стран.',
      features: [
        'Консолидацию грузов',
        'Морские, авиа и автоперевозки',
        'Таможенное оформление',
        'Работаем по DDP/DAP'
      ],
      color: '#ef4444'
    },
    {
      icon: '🔄',
      title: 'Returns & Reverse Logistics',
      description: 'We turn returns into opportunities. Управление возвратами, сортировка и подготовка к повторной продаже.',
      features: [
        'Проверку и фотоотчёт',
        'Ремаркетинг, переупаковку, утилизацию',
        'Автоматическую синхронизацию со складом',
        'Обработку возвратов под ключ'
      ],
      color: '#06b6d4'
    },
    {
      icon: '🛡️',
      title: 'Insurance & Goods Security',
      description: 'Your stock — protected and insured. Каждая единица товара защищена.',
      features: [
        'Страхование хранения и перевозки',
        'Защиту от краж, повреждений и пожара',
        'Отчётность по каждому инциденту',
        'Сотрудничество с европейскими страховыми компаниями'
      ],
      color: '#84cc16'
    },
    {
      icon: '💻',
      title: 'Tech Platform & API',
      description: 'Full visibility, full control. Центр управления для твоей логистики.',
      features: [
        'Онлайн-панель (dashboard)',
        'Интеграции с Amazon, Shopify и др.',
        'Автоматические отчёты и аналитика',
        'API-доступ и данные в реальном времени'
      ],
      color: '#ec4899'
    },
    {
      icon: '📈',
      title: 'Value-Added Logistics',
      description: 'Beyond fulfillment. Помогаем масштабировать бизнес в Европе.',
      features: [
        'B2B поставки',
        'Контент-съёмку (фото, видео)',
        'Налоговое сопровождение и VAT',
        'Консалтинг по выходу на рынок ЕС'
      ],
      color: '#f97316'
    }
  ]

  const trustBadges = [
    { icon: '⭐', label: 'Top Rated', color: '#f59e0b' },
    { icon: '🛡️', label: 'Insured Goods', color: '#10b981' },
    { icon: '⚡', label: 'Fast Delivery', color: '#3b82f6' },
    { icon: '🔒', label: 'Secure', color: '#ef4444' },
    { icon: '📊', label: 'Real-time Tracking', color: '#8b5cf6' },
    { icon: '🚀', label: 'Quick Setup', color: '#ec4899' },
    { icon: '💎', label: 'Premium Quality', color: '#06b6d4' },
    { icon: '🌍', label: 'Global Reach', color: '#84cc16' }
  ]

  const processSteps = [
    {
      step: '1',
      icon: '📞',
      title: 'Consultation',
      description: 'Business analysis and solution design'
    },
    {
      step: '2',
      icon: '🔌',
      title: 'Integration',
      description: 'Seamless system connection'
    },
    {
      step: '3',
      icon: '🧪',
      title: 'Testing',
      description: 'Trial shipments and optimization'
    },
    {
      step: '4',
      icon: '🚀',
      title: 'Launch',
      description: 'Full-scale operations'
    },
    {
      step: '5',
      icon: '📊',
      title: 'Analytics',
      description: 'Performance monitoring'
    }
  ]

  return (
    <div className="fade-in">
      <Header />
      
      {/* Hero Section - Updated */}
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
              Enterprise Logistics Services
            </h1>
            <p style={{
              fontSize: '1.25rem',
              lineHeight: '1.6',
              color: 'rgba(255,255,255,0.9)',
              marginBottom: '3rem'
            }}>
              Complete end-to-end logistics solutions for scaling your European operations. 
              From fulfillment to customs clearance and everything in between.
            </p>
            
            {/* Trust Indicators */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '3rem',
              marginBottom: '3rem',
              flexWrap: 'wrap'
            }}>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: '2rem', fontWeight: '700', color: 'white'}}>24-48h</div>
                <div style={{fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)'}}>EU Delivery</div>
              </div>
              <div style={{height: '40px', width: '1px', backgroundColor: 'rgba(255,255,255,0.3)'}}></div>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: '2rem', fontWeight: '700', color: 'white'}}>99.9%</div>
                <div style={{fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)'}}>Accuracy Rate</div>
              </div>
              <div style={{height: '40px', width: '1px', backgroundColor: 'rgba(255,255,255,0.3)'}}></div>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: '2rem', fontWeight: '700', color: 'white'}}>150+</div>
                <div style={{fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)'}}>Happy Clients</div>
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
                Get Custom Quote
              </a>
              <a href="#services" style={{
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
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges - Updated */}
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

      {/* Services Grid - Completely Redesigned */}
      <section id="services" style={{backgroundColor: 'white', padding: '5rem 0'}}>
        <div className="container">
          <div style={{textAlign: 'center', marginBottom: '4rem'}}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '1rem',
              color: '#1e293b'
            }}>
              Comprehensive Logistics Solutions
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#64748b',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              9 specialized services to handle every aspect of your European logistics
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '2rem'
          }}>
            {services.map((service, index) => (
              <div key={index} style={{
                border: '1px solid #e2e8f0',
                backgroundColor: 'white',
                borderRadius: '16px',
                padding: '2.5rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column',
                height: '100%'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
                e.currentTarget.style.borderColor = service.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
                e.currentTarget.style.borderColor = '#e2e8f0';
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1.5rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    width: '64px',
                    height: '64px',
                    backgroundColor: service.color,
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    color: 'white',
                    flexShrink: 0
                  }}>
                    {service.icon}
                  </div>
                  <div style={{flex: 1}}>
                    <h3 style={{
                      fontSize: '1.25rem',
                      fontWeight: '700',
                      color: '#1e293b',
                      marginBottom: '0.5rem',
                      lineHeight: '1.3'
                    }}>
                      {service.title}
                    </h3>
                    <p style={{
                      color: '#64748b',
                      lineHeight: '1.5',
                      fontSize: '0.875rem'
                    }}>
                      {service.description}
                    </p>
                  </div>
                </div>

                <div style={{marginBottom: '2rem', flex: 1}}>
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      marginBottom: '0.75rem',
                      fontSize: '0.875rem',
                      color: '#475569',
                      lineHeight: '1.4'
                    }}>
                      <span style={{
                        color: service.color,
                        marginRight: '0.75rem',
                        fontSize: '1rem',
                        flexShrink: 0,
                        marginTop: '0.125rem'
                      }}>•</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <a href="/contact" style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: 'transparent',
                  color: service.color,
                  fontWeight: '600',
                  border: `2px solid ${service.color}`,
                  borderRadius: '8px',
                  textDecoration: 'none',
                  textAlign: 'center',
                  transition: 'all 0.2s ease',
                  fontSize: '0.875rem',
                  marginTop: 'auto'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = service.color;
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = service.color;
                }}>
                  Discuss Project
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section - Updated */}
      <section style={{backgroundColor: '#f8fafc', padding: '5rem 0'}}>
        <div className="container">
          <div style={{textAlign: 'center', marginBottom: '4rem'}}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '1rem',
              color: '#1e293b'
            }}>
              Our 5-Step Process
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#64748b',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Simple, transparent process to get your European logistics running smoothly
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

            {processSteps.map((step, index) => (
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

      {/* Integration Partners */}
      <section style={{backgroundColor: 'white', padding: '4rem 0'}}>
        <div className="container">
          <div style={{textAlign: 'center', marginBottom: '3rem'}}>
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '700',
              marginBottom: '1rem',
              color: '#1e293b'
            }}>
              Seamless Integrations
            </h2>
            <p style={{
              fontSize: '1rem',
              color: '#64748b',
              maxWidth: '500px',
              margin: '0 auto'
            }}>
              Connect with all major e-commerce platforms and marketplaces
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
        </div>
      </section>

      {/* Final CTA - Updated */}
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
            Ready to Optimize Your European Logistics?
          </h2>
          <p style={{
            fontSize: '1.25rem',
            marginBottom: '2.5rem',
            color: 'rgba(255,255,255,0.9)',
            maxWidth: '600px',
            margin: '0 auto 2.5rem'
          }}>
            Get a custom solution tailored to your business needs and scale across Europe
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
              Get Custom Quote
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
              <span>Free Consultation</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <span>✓</span>
              <span>Custom Pricing</span>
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