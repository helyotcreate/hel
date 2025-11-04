'use client'

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "E-commerce Logistics Optimization: 5 Steps to Reduce Costs by 30%",
      excerpt: "Practical guide to optimizing supply chains for online stores. Real cases and numbers.",
      date: "December 15, 2024",
      readTime: "6 min",
      category: "E-commerce",
      slug: "optimize-ecommerce-logistics",
      image: "🚀"
    },
    {
      id: 2,
      title: "Amazon FBA vs FBM in Europe: Complete Analysis for Businesses",
      excerpt: "Detailed comparison of two Amazon business models. Which suits you and how to avoid penalties.",
      date: "December 12, 2024",
      readTime: "8 min",
      category: "Amazon",
      slug: "amazon-fba-fbm-europe",
      image: "📦"
    },
    {
      id: 3,
      title: "Reducing Delivery Costs by 40%: Helyot Case with Cosmetics Brand",
      excerpt: "How we helped a brand reduce logistics costs and accelerate delivery across Europe.",
      date: "December 10, 2024",
      readTime: "7 min",
      category: "Case Studies",
      slug: "delivery-cost-reduction-case",
      image: "💰"
    },
    {
      id: 4,
      title: "EU Customs Clearance 2024: New Rules and Legal Workarounds",
      excerpt: "Latest EU legislation changes and strategies for hassle-free import.",
      date: "December 8, 2024",
      readTime: "9 min",
      category: "Customs",
      slug: "eu-customs-2024",
      image: "🌍"
    },
    {
      id: 5,
      title: "Warehouse Analytics: How Data Increases Profit by 25%",
      excerpt: "Key metrics to track and how to use analytics for inventory optimization.",
      date: "December 5, 2024",
      readTime: "5 min",
      category: "Analytics",
      slug: "warehouse-analytics-profit",
      image: "📊"
    },
    {
      id: 6,
      title: "AI in Logistics: How Algorithms Predict Demand and Prevent Losses",
      excerpt: "Real examples of artificial intelligence for supply chain optimization.",
      date: "December 3, 2024",
      readTime: "6 min",
      category: "Technology",
      slug: "ai-logistics-demand",
      image: "🤖"
    }
  ]

  const categories = [
    { name: "All", count: 15, slug: "all" },
    { name: "E-commerce", count: 4, slug: "ecommerce" },
    { name: "Amazon", count: 3, slug: "amazon" },
    { name: "Case Studies", count: 2, slug: "case-studies" },
    { name: "Customs", count: 2, slug: "customs" },
    { name: "Analytics", count: 2, slug: "analytics" },
    { name: "Technology", count: 2, slug: "technology" }
  ]

  const popularPosts = [
    {
      title: "How We Reduced Delivery Costs by 40% for Cosmetics Brand",
      date: "December 10, 2024",
      reads: "1.2K",
      slug: "delivery-cost-reduction-case"
    },
    {
      title: "TOP 5 Mistakes When Working with Amazon FBA in Europe",
      date: "December 7, 2024",
      reads: "980",
      slug: "amazon-fba-mistakes"
    },
    {
      title: "Packaging Strategies: Reduce Product Damage by 90%",
      date: "December 3, 2024",
      reads: "756",
      slug: "packaging-strategies"
    }
  ]

  // Safe data access
  const featuredPost = blogPosts[0]
  const otherPosts = blogPosts.slice(1)

  return (
    <div className="fade-in">
      {/* Navigation */}
      <header style={{
        backgroundColor: 'white',
        padding: '16px 0',
        borderBottom: '1px solid #e2e8f0',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backdropFilter: 'blur(10px)'
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#1e3a8a',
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
                color: '#64748b',
                fontWeight: '500',
                fontSize: '14px',
                textDecoration: 'none',
                transition: 'color 0.2s ease'
              }}>Home</a>
              <a href="/services" style={{
                color: '#64748b',
                fontWeight: '500',
                fontSize: '14px',
                textDecoration: 'none',
                transition: 'color 0.2s ease'
              }}>Services</a>
              <a href="/industries" style={{
                color: '#64748b',
                fontWeight: '500',
                fontSize: '14px',
                textDecoration: 'none',
                transition: 'color 0.2s ease'
              }}>Industries</a>
              <a href="/blog" style={{
                color: '#2563eb',
                fontWeight: '600',
                fontSize: '14px',
                textDecoration: 'none'
              }}>Blog</a>
              <a href="/contact" style={{
                color: '#64748b',
                fontWeight: '500',
                fontSize: '14px',
                textDecoration: 'none',
                transition: 'color 0.2s ease'
              }}>Contact</a>
            </nav>

            <a href="/contact" style={{
              padding: '10px 24px',
              backgroundColor: '#2563eb',
              color: 'white',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#1d4ed8';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#2563eb';
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
              Get Quote
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
        color: 'white',
        padding: '80px 0 50px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 70% 30%, rgba(59, 130, 246, 0.2) 0%, transparent 50%)',
          pointerEvents: 'none'
        }} />
        
        <div className="container">
          <div style={{
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center',
            position: 'relative',
            zIndex: 2
          }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'rgba(255,255,255,0.15)',
              padding: '8px 20px',
              borderRadius: '50px',
              marginBottom: '1.5rem',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              <span style={{
                width: '6px',
                height: '6px',
                backgroundColor: '#fbbf24',
                borderRadius: '50%'
              }}></span>
              <span style={{
                fontSize: '14px',
                fontWeight: '500',
                letterSpacing: '0.5px'
              }}>EXPERT LOGISTICS INSIGHTS</span>
            </div>
            
            <h1 style={{
              fontSize: '3rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              lineHeight: '1.1',
              letterSpacing: '-0.02em'
            }}>
              Strategic Logistics
              <br />
              <span style={{
                backgroundImage: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                Intelligence
              </span>
            </h1>
            
            <p style={{
              fontSize: '1.25rem',
              marginBottom: '2.5rem',
              color: 'rgba(255,255,255,0.9)',
              lineHeight: '1.6',
              maxWidth: '600px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}>
              Data-driven analysis and expert strategies for European e-commerce logistics, 
              supply chain optimization, and sustainable business growth.
            </p>

            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              alignItems: 'center'
            }}>
              <a href="#featured" style={{
                padding: '14px 32px',
                fontSize: '1rem',
                backgroundColor: 'white',
                color: '#2563eb',
                fontWeight: '600',
                border: 'none',
                borderRadius: '8px',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
                📚 Explore Articles
              </a>
              <a href="#subscribe" style={{
                padding: '14px 32px',
                fontSize: '1rem',
                backgroundColor: 'transparent',
                color: 'white',
                fontWeight: '600',
                border: '2px solid rgba(255,255,255,0.3)',
                borderRadius: '8px',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.color = '#2563eb';
                e.currentTarget.style.borderColor = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
              }}>
                📰 Get Insights
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section style={{
        padding: '40px 0',
        backgroundColor: '#f8fafc',
        borderBottom: '1px solid #e2e8f0'
      }}>
        <div className="container">
          <div style={{
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            <div style={{
              position: 'relative'
            }}>
              <input 
                type="text" 
                placeholder="Search articles on logistics, e-commerce, supply chain..."
                style={{
                  width: '100%',
                  padding: '16px 50px 16px 20px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '16px',
                  transition: 'all 0.2s ease',
                  backgroundColor: 'white',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2563eb';
                  e.target.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.15)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
                }}
              />
              <button style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: '#64748b',
                cursor: 'pointer',
                padding: '8px',
                borderRadius: '6px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#2563eb';
                e.currentTarget.style.backgroundColor = '#dbeafe';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#64748b';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}>
                <span style={{fontSize: '18px'}}>🔍</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section style={{padding: '60px 0', backgroundColor: '#f8fafc'}} id="featured">
        <div className="container">
          <div className="blog-layout">
            {/* Main Column */}
            <div className="blog-main">
              {/* Featured Post */}
              {featuredPost && (
                <div style={{
                  border: '1px solid #e2e8f0',
                  backgroundColor: 'white',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  marginBottom: '3rem'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
                }}>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1.2fr 0.8fr',
                    gap: '0',
                    alignItems: 'stretch',
                    minHeight: '320px'
                  }}>
                    <div style={{
                      padding: '2.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        marginBottom: '1.5rem'
                      }}>
                        <span style={{
                          display: 'inline-block',
                          backgroundColor: '#2563eb',
                          color: 'white',
                          padding: '6px 16px',
                          borderRadius: '16px',
                          fontSize: '12px',
                          fontWeight: '600',
                          letterSpacing: '0.5px'
                        }}>
                          FEATURED
                        </span>
                        <span style={{
                          backgroundColor: '#dcfce7',
                          color: '#166534',
                          padding: '4px 12px',
                          borderRadius: '16px',
                          fontSize: '12px',
                          fontWeight: '600'
                        }}>
                          {featuredPost.category}
                        </span>
                      </div>
                      
                      <h2 style={{
                        fontSize: '1.75rem',
                        fontWeight: '700',
                        marginBottom: '1rem',
                        lineHeight: '1.3',
                        color: '#1e293b'
                      }}>
                        {featuredPost.title}
                      </h2>
                      
                      <p style={{
                        color: '#64748b',
                        lineHeight: '1.6',
                        marginBottom: '1.5rem',
                        fontSize: '1rem'
                      }}>
                        {featuredPost.excerpt}
                      </p>
                      
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1.5rem',
                        marginBottom: '2rem'
                      }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: '#64748b',
                          fontSize: '14px'
                        }}>
                          <span>📅</span>
                          {featuredPost.date}
                        </div>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: '#64748b',
                          fontSize: '14px'
                        }}>
                          <span>⏱️</span>
                          {featuredPost.readTime}
                        </div>
                      </div>
                      
                      <a href={`/blog/${featuredPost.slug}`} style={{
                        padding: '12px 28px',
                        backgroundColor: '#2563eb',
                        color: 'white',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        fontSize: '14px',
                        fontWeight: '600',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'all 0.2s ease',
                        width: 'fit-content'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#1d4ed8';
                        e.currentTarget.style.transform = 'translateX(4px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#2563eb';
                        e.currentTarget.style.transform = 'translateX(0)';
                      }}>
                        Read Analysis
                        <span style={{transition: 'transform 0.2s ease'}}>→</span>
                      </a>
                    </div>
                    
                    <div style={{
                      backgroundColor: '#1e3a8a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '64px',
                      position: 'relative',
                      overflow: 'hidden'
                    }}>
                      {featuredPost.image}
                      <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.9) 0%, rgba(37, 99, 235, 0.7) 100%)'
                      }} />
                    </div>
                  </div>
                </div>
              )}

              {/* Articles Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1.5rem',
                marginBottom: '3rem'
              }}>
                {otherPosts.map((post) => (
                  <article key={post.id} style={{
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    backgroundColor: 'white',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
                  }}>
                    <div style={{
                      height: '140px',
                      backgroundColor: '#1e3a8a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '36px',
                      color: 'white'
                    }}>
                      {post.image}
                    </div>
                    
                    <div style={{padding: '1.5rem'}}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        marginBottom: '12px'
                      }}>
                        <span style={{
                          backgroundColor: '#dbeafe',
                          color: '#2563eb',
                          padding: '4px 12px',
                          borderRadius: '16px',
                          fontSize: '11px',
                          fontWeight: '600'
                        }}>
                          {post.category}
                        </span>
                        <span style={{
                          color: '#64748b',
                          fontSize: '12px',
                          fontWeight: '500'
                        }}>
                          {post.readTime}
                        </span>
                      </div>

                      <h3 style={{
                        fontSize: '1.125rem',
                        fontWeight: '600',
                        marginBottom: '10px',
                        lineHeight: '1.4',
                        color: '#1e293b'
                      }}>
                        <a href={`/blog/${post.slug}`} style={{
                          color: 'inherit',
                          textDecoration: 'none'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = '#2563eb';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = '#1e293b';
                        }}>
                          {post.title}
                        </a>
                      </h3>

                      <p style={{
                        color: '#64748b',
                        lineHeight: '1.5',
                        fontSize: '14px',
                        marginBottom: '16px'
                      }}>
                        {post.excerpt}
                      </p>

                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingTop: '12px',
                        borderTop: '1px solid #f1f5f9'
                      }}>
                        <span style={{
                          color: '#64748b',
                          fontSize: '12px',
                          fontWeight: '500'
                        }}>
                          {post.date}
                        </span>
                        <a href={`/blog/${post.slug}`} style={{
                          color: '#2563eb',
                          fontWeight: '600',
                          fontSize: '14px',
                          textDecoration: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.gap = '6px';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.gap = '4px';
                        }}>
                          Read
                          <span>→</span>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Pagination */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '8px'
              }}>
                <button style={{
                  padding: '10px 16px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  backgroundColor: 'white',
                  color: '#374151',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Previous
                </button>
                <button style={{
                  padding: '10px 16px',
                  border: '1px solid #2563eb',
                  borderRadius: '8px',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  1
                </button>
                <button style={{
                  padding: '10px 16px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  backgroundColor: 'white',
                  color: '#374151',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  2
                </button>
                <button style={{
                  padding: '10px 16px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  backgroundColor: 'white',
                  color: '#374151',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  3
                </button>
                <button style={{
                  padding: '10px 16px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  backgroundColor: 'white',
                  color: '#374151',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Next
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <aside style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem'
            }}>
              {/* Categories */}
              <div style={{
                border: '1px solid #e2e8f0',
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '1.5rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
              }}>
                <h3 style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  marginBottom: '1.25rem',
                  color: '#1e293b'
                }}>
                  📂 Categories
                </h3>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem'
                }}>
                  {categories.map((category, index) => (
                    <a 
                      key={index}
                      href={`/blog/category/${category.slug}`}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        color: '#374151',
                        textDecoration: 'none',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        transition: 'all 0.2s ease',
                        backgroundColor: 'transparent'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#2563eb';
                        e.currentTarget.style.backgroundColor = '#f8fafc';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#374151';
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }}
                    >
                      <span style={{fontSize: '14px', fontWeight: '500'}}>
                        {category.name}
                      </span>
                      <span style={{
                        backgroundColor: '#f1f5f9',
                        color: '#64748b',
                        padding: '2px 8px',
                        borderRadius: '10px',
                        fontSize: '11px',
                        fontWeight: '600'
                      }}>
                        {category.count}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Popular Posts */}
              <div style={{
                border: '1px solid #e2e8f0',
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '1.5rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
              }}>
                <h3 style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  marginBottom: '1.25rem',
                  color: '#1e293b'
                }}>
                  🔥 Trending Now
                </h3>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}>
                  {popularPosts.map((post, index) => (
                    <a 
                      key={index}
                      href={`/blog/${post.slug}`}
                      style={{
                        display: 'block',
                        color: '#374151',
                        textDecoration: 'none',
                        padding: '12px',
                        borderRadius: '8px',
                        border: '1px solid #f1f5f9',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#2563eb';
                        e.currentTarget.style.backgroundColor = '#f8fafc';
                        e.currentTarget.style.borderColor = '#dbeafe';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#374151';
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.borderColor = '#f1f5f9';
                      }}
                    >
                      <h4 style={{
                        fontSize: '14px',
                        fontWeight: '600',
                        marginBottom: '6px',
                        lineHeight: '1.4'
                      }}>
                        {post.title}
                      </h4>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '12px',
                        color: '#64748b'
                      }}>
                        <span>{post.date}</span>
                        <span>👁️ {post.reads}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* CTA Sidebar */}
              <div style={{
                background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
                color: 'white',
                borderRadius: '12px',
                padding: '2rem',
                textAlign: 'center'
              }}>
                <div style={{fontSize: '2rem', marginBottom: '1rem'}}>
                  💼
                </div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.75rem'
                }}>
                  Scale Your Business
                </h3>
                <p style={{
                  fontSize: '14px',
                  marginBottom: '1.5rem',
                  opacity: '0.9',
                  lineHeight: '1.5'
                }}>
                  Get expert logistics consultation for European market expansion
                </p>
                <a href="/contact" style={{
                  width: '100%',
                  padding: '12px 24px',
                  backgroundColor: 'white',
                  color: '#2563eb',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: '600',
                  display: 'inline-block',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
                  Get Free Consultation
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section style={{
        background: 'linear-gradient(135deg, #1e293b 0%, #374151 100%)',
        color: 'white',
        padding: '60px 0'
      }} id="subscribe">
        <div className="container">
          <div style={{
            maxWidth: '500px',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '700',
              marginBottom: '1rem'
            }}>
              Stay Updated
            </h2>
            <p style={{
              fontSize: '1.125rem',
              marginBottom: '2rem',
              color: 'rgba(255,255,255,0.9)',
              lineHeight: '1.6'
            }}>
              Get the latest logistics insights and e-commerce strategies delivered to your inbox
            </p>
            <div style={{
              display: 'flex',
              gap: '12px',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              <input 
                type="email" 
                placeholder="Enter your email"
                style={{
                  width: '100%',
                  padding: '14px 20px',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  backgroundColor: 'white'
                }}
              />
              <button style={{
                padding: '14px 32px',
                backgroundColor: '#f59e0b',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '16px',
                transition: 'all 0.2s ease',
                width: '100%'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#d97706';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f59e0b';
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                Subscribe to Newsletter
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#1e293b',
        color: 'white',
        padding: '60px 0 40px'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '40px',
            marginBottom: '40px'
          }}>
            <div>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '700',
                marginBottom: '16px'
              }}>
                HELYOT
              </h3>
              <p style={{
                color: '#cbd5e1',
                lineHeight: '1.6',
                fontSize: '14px'
              }}>
                Comprehensive logistics solutions for European expansion and scaling
              </p>
            </div>
            
            <div>
              <h4 style={{
                fontWeight: '600',
                marginBottom: '16px',
                fontSize: '16px'
              }}>
                Services
              </h4>
              <div style={{
                color: '#cbd5e1',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '14px'
              }}>
                <a href="/services" style={{color: '#cbd5e1', textDecoration: 'none'}}>Fulfillment</a>
                <a href="/services" style={{color: '#cbd5e1', textDecoration: 'none'}}>Storage</a>
                <a href="/services" style={{color: '#cbd5e1', textDecoration: 'none'}}>Amazon Compliance</a>
              </div>
            </div>

            <div>
              <h4 style={{
                fontWeight: '600',
                marginBottom: '16px',
                fontSize: '16px'
              }}>
                Company
              </h4>
              <div style={{
                color: '#cbd5e1',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '14px'
              }}>
                <a href="/about" style={{color: '#cbd5e1', textDecoration: 'none'}}>About</a>
                <a href="/blog" style={{color: '#cbd5e1', textDecoration: 'none'}}>Blog</a>
                <a href="/contact" style={{color: '#cbd5e1', textDecoration: 'none'}}>Contact</a>
              </div>
            </div>

            <div>
              <h4 style={{
                fontWeight: '600',
                marginBottom: '16px',
                fontSize: '16px'
              }}>
                Contact
              </h4>
              <div style={{
                color: '#cbd5e1',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '14px'
              }}>
                <p>📞 +7 (999) 999-99-99</p>
                <p>✉️ info@helyot.com</p>
                <p>🏢 Moscow, Logisticheskaya st., 123</p>
              </div>
            </div>
          </div>
          
          <div style={{
            borderTop: '1px solid #374151',
            paddingTop: '32px',
            textAlign: 'center',
            color: '#9ca3af',
            fontSize: '14px'
          }}>
            <p>© 2024 Helyot. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        .blog-layout {
          display: grid;
          grid-template-columns: 1fr 350px;
          gap: 40px;
          align-items: start;
        }
        
        .blog-main {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }
        
        .fade-in {
          animation: fadeIn 0.6s ease-in;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @media (max-width: 1024px) {
          .blog-layout {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
        
        @media (max-width: 768px) {
          .blog-main > div:nth-child(2) {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}