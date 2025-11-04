'use client';

import { useState, useEffect } from 'react';

interface FormData {
  name: string;
  email: string;
  company: string;
  volume: string;
}

export default function AsiaFulfillment() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<FormData>({ 
    name: '', 
    email: '',
    company: '',
    volume: ''
  });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const ConsultationModal = () => {
    if (!isModalOpen) return null;

    return (
      <div className="modal-overlay">
        <div className="modal">
          <div className="modal-header">
            <h3>Получить консультацию</h3>
            <p>Наш специалист свяжется с вами в течение 15 минут</p>
            <button onClick={() => setIsModalOpen(false)} className="close-btn">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
          <form className="modal-form">
            <div className="input-group">
              <input type="text" placeholder="Ваше имя" />
            </div>
            <div className="input-group">
              <input type="email" placeholder="Email" />
            </div>
            <div className="input-group">
              <input type="text" placeholder="Компания" />
            </div>
            <div className="input-group">
              <select>
                <option>Ежемесячный объем</option>
                <option>1,000 - 5,000 единиц</option>
                <option>5,000 - 20,000 единиц</option>
                <option>20,000+ единиц</option>
              </select>
            </div>
            <button type="submit" className="submit-btn">
              Получить расчет
            </button>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="asia-fulfillment">
      <ConsultationModal />

      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <div className="logo-icon">🌏</div>
              <span className="logo-text">HELYOT</span>
            </div>
            <nav className="nav">
              <a href="#services">Услуги</a>
              <a href="#advantages">Преимущества</a>
              <a href="#pricing">Тарифы</a>
              <a href="#process">Процесс</a>
            </nav>
            <div className="header-actions">
              <a href="tel:+79999999999" className="contact-link">+7 (999) 999-99-99</a>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="cta-btn primary"
              >
                Консультация
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">ASIA FULFILLMENT</div>
            <h1 className="hero-title fade-in">
              Фулфилмент в Азии
              <span className="gradient-text"> для международных продавцов</span>
            </h1>
            <p className="hero-description fade-in">
              Полный цикл услуг в Китае, Корее и Юго-Восточной Азии. 
              Склады, логистика и подготовка товаров под ключ.
            </p>
            <div className="hero-actions fade-in">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="cta-btn primary large"
              >
                🚀 Начать работу
              </button>
              <button className="cta-btn secondary large">
                📞 Заказать звонок
              </button>
            </div>
            <div className="hero-stats fade-in">
              <div className="stat">
                <div className="stat-number">99.7%</div>
                <div className="stat-label">Соответствие стандартам</div>
              </div>
              <div className="stat">
                <div className="stat-number">24-48ч</div>
                <div className="stat-label">Время обработки</div>
              </div>
              <div className="stat">
                <div className="stat-number">250+</div>
                <div className="stat-label">Клиентов</div>
              </div>
              <div className="stat">
                <div className="stat-number">40%</div>
                <div className="stat-label">Экономия на логистике</div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-background">
          <div className="gradient-orb"></div>
        </div>
      </section>

      {/* Trust Bar - REDESIGNED */}
      <section className="trust-bar">
        <div className="container">
          <div className="trust-content">
            <div className="trust-label">Нам доверяют ведущие компании</div>
            <div className="trust-logos">
              {[
                { name: "Global E-Commerce Inc", color: "from-blue-500 to-cyan-500" },
                { name: "Asia Trade Partners", color: "from-green-500 to-emerald-500" },
                { name: "Import Export Ltd", color: "from-purple-500 to-pink-500" },
                { name: "Retail Giants", color: "from-orange-500 to-red-500" },
                { name: "Supply Chain Masters", color: "from-indigo-500 to-blue-500" },
                { name: "Marketplace Leaders", color: "from-yellow-500 to-orange-500" }
              ].map((company, index) => (
                <div key={index} className="trust-logo fade-in">
                  <div className={`trust-logo-bg gradient-${company.color.split(' ')[1]}`}></div>
                  <span className="trust-logo-text">{company.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services - REDESIGNED IN STRIPE STYLE */}
      <section id="services" className="services">
        <div className="container">
          <div className="section-header">
            <h2>Комплексные решения для Amazon FBA</h2>
            <p>Полный спектр услуг для успешных продаж на Amazon</p>
          </div>
          <div className="services-grid">
            {[
              {
                icon: "🏷️",
                title: "Профессиональная маркировка",
                description: "Точная маркировка FNSKU с гарантией 100% соответствия требованиям Amazon",
                gradient: "from-blue-500 to-cyan-500"
              },
              {
                icon: "📦",
                title: "Умная упаковка",
                description: "Retail-ready упаковка, оптимизированная для продаж и транспортировки",
                gradient: "from-green-500 to-emerald-500"
              },
              {
                icon: "🔍",
                title: "Контроль качества",
                description: "Многоуровневая проверка каждого товара перед отправкой",
                gradient: "from-purple-500 to-pink-500"
              },
              {
                icon: "🚚",
                title: "Паллетизация",
                description: "Правильная паллетизация по стандартам Amazon fulfillment центров",
                gradient: "from-orange-500 to-red-500"
              },
              {
                icon: "📊",
                title: "Аналитика и отчетность",
                description: "Real-time дашборд с полной видимостью ваших операций",
                gradient: "from-indigo-500 to-blue-500"
              },
              {
                icon: "⚡",
                title: "Экспресс-обработка",
                description: "Приоритетная обработка заказов с ускоренной доставкой",
                gradient: "from-yellow-500 to-orange-500"
              }
            ].map((service, index) => (
              <div key={index} className="service-card fade-in">
                <div className="service-card-inner">
                  <div className={`service-icon-wrapper gradient-${service.gradient.split(' ')[1]}`}>
                    <div className="service-icon">{service.icon}</div>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-arrow">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M4.16666 10H15.8333M15.8333 10L10 4.16666M15.8333 10L10 15.8333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages - NEW SECTION */}
      <section id="advantages" className="advantages">
        <div className="container">
          <div className="section-header">
            <h2>Почему выбирают нас</h2>
            <p>Ключевые преимущества для вашего бизнеса</p>
          </div>
          <div className="advantages-grid">
            {[
              {
                icon: "💰",
                title: "Экономия до 40%",
                description: "Снижаем логистические издержки за счет оптимизации процессов и объемных скидок"
              },
              {
                icon: "⚡",
                title: "Скорость обработки",
                description: "Обработка заказов за 24-48 часов благодаря автоматизированным процессам"
              },
              {
                icon: "🛡️",
                title: "Гарантия качества",
                description: "100% соответствие стандартам Amazon. Страхуем товары на всех этапах"
              },
              {
                icon: "🌍",
                title: "Глобальное присутствие",
                description: "Склады в Китае, Корее, Европе и США для оптимальной логистики"
              },
              {
                icon: "📈",
                title: "Масштабируемость",
                description: "Гибкие решения для бизнеса любого объема - от стартапов до корпораций"
              },
              {
                icon: "🔧",
                title: "Технологии",
                description: "Собственная платформа с API интеграцией и реальной аналитикой"
              }
            ].map((advantage, index) => (
              <div key={index} className="advantage-card fade-in">
                <div className="advantage-icon">{advantage.icon}</div>
                <h3>{advantage.title}</h3>
                <p>{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Showcase - LIGHT BACKGROUND */}
      <section className="stats-showcase-light">
        <div className="container">
          <div className="stats-content">
            <div className="stats-text">
              <h2>Масштаб операций</h2>
              <p>Обрабатываем миллионы единиц товаров с максимальной эффективностью</p>
            </div>
            <div className="stats-grid">
              <div className="stat-item fade-in">
                <div className="stat-icon">📦</div>
                <div className="stat-content">
                  <div className="stat-number">2M+</div>
                  <div className="stat-label">Единиц обрабатывается ежемесячно</div>
                </div>
              </div>
              <div className="stat-item fade-in">
                <div className="stat-icon">🎯</div>
                <div className="stat-content">
                  <div className="stat-number">99.9%</div>
                  <div className="stat-label">Точность обработки заказов</div>
                </div>
              </div>
              <div className="stat-item fade-in">
                <div className="stat-icon">🌍</div>
                <div className="stat-content">
                  <div className="stat-number">15</div>
                  <div className="stat-label">Стран доставки</div>
                </div>
              </div>
              <div className="stat-item fade-in">
                <div className="stat-icon">🛡️</div>
                <div className="stat-content">
                  <div className="stat-number">24/7</div>
                  <div className="stat-label">Поддержка клиентов</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="pricing">
        <div className="container">
          <div className="section-header">
            <h2>Прозрачные тарифы</h2>
            <p>Гибкие условия для бизнеса любого масштаба</p>
          </div>
          <div className="pricing-cards">
            <div className="pricing-card fade-in">
              <div className="plan-header">
                <div className="plan-badge basic">Старт</div>
                <h3>Стартовый</h3>
                <div className="price">
                  <span className="amount">$0.50</span>
                  <span className="period">за единицу/мес</span>
                </div>
              </div>
              <ul className="plan-features">
                <li>✓ До 1,000 единиц в месяц</li>
                <li>✓ Базовая упаковка</li>
                <li>✓ Стандартная обработка</li>
                <li>✓ Поддержка по email</li>
                <li>✓ Отчетность раз в неделю</li>
              </ul>
              <button className="plan-btn">Начать</button>
            </div>

            <div className="pricing-card featured fade-in">
              <div className="plan-badge popular">Популярный</div>
              <div className="plan-header">
                <h3>Бизнес</h3>
                <div className="price">
                  <span className="amount">$0.35</span>
                  <span className="period">за единицу/мес</span>
                </div>
              </div>
              <ul className="plan-features">
                <li>✓ До 10,000 единиц в месяц</li>
                <li>✓ Премиум упаковка</li>
                <li>✓ Приоритетная обработка</li>
                <li>✓ Персональный менеджер</li>
                <li>✓ API интеграция</li>
                <li>✓ Ежедневная отчетность</li>
              </ul>
              <button className="plan-btn primary">Выбрать тариф</button>
            </div>

            <div className="pricing-card fade-in">
              <div className="plan-header">
                <div className="plan-badge enterprise">Энтерпрайз</div>
                <h3>Корпоративный</h3>
                <div className="price">
                  <span className="amount">Индивидуально</span>
                  <span className="period">объемные скидки</span>
                </div>
              </div>
              <ul className="plan-features">
                <li>✓ Безлимитный объем</li>
                <li>✓ Кастомные решения</li>
                <li>✓ Выделенная команда</li>
                <li>✓ 24/7 поддержка</li>
                <li>✓ Расширенная аналитика</li>
                <li>✓ Интеграция с 50+ платформами</li>
              </ul>
              <button className="plan-btn">Обсудить проект</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Готовы выйти на азиатские рынки?</h2>
            <p>Присоединяйтесь к 250+ успешным продавцам, которые уже доверили нам свою логистику в Азии</p>
            <div className="cta-actions">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="cta-btn primary xl"
              >
                🚀 Получить расчет
              </button>
              <button className="cta-btn secondary xl">
                📞 Позвонить нам
              </button>
            </div>
            <div className="cta-guarantees">
              <div className="guarantee">✅ Гарантия соответствия стандартам</div>
              <div className="guarantee">✅ Персональный менеджер</div>
              <div className="guarantee">✅ Снижение затрат до 40%</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="logo">
                <div className="logo-icon">🌏</div>
                <span className="logo-text">HELYOT</span>
              </div>
              <p>Фулфилмент и логистика в Азии с 2018 года</p>
            </div>
            <div className="footer-section">
              <h4>Контакты</h4>
              <a href="tel:+79999999999">📞 +7 (999) 999-99-99</a>
              <a href="mailto:asia@helyot.com">✉️ asia@helyot.com</a>
              <p>📍 Москва, ул. Логистическая, 15</p>
            </div>
            <div className="footer-section">
              <h4>Услуги</h4>
              <a href="#services">Фулфилмент в Китае</a>
              <a href="#services">Фулфилмент в Корее</a>
              <a href="#services">Фулфилмент в Сингапуре</a>
            </div>
            <div className="footer-section">
              <h4>Компания</h4>
              <a href="#">О нас</a>
              <a href="#">Вакансии</a>
              <a href="#">Контакты</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2024 Helyot. Все права защищены.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .asia-fulfillment {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          color: #1a1a1a;
          line-height: 1.6;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* Header */
        .header {
          position: fixed;
          top: 0;
          width: 100%;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          z-index: 1000;
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-icon {
          font-size: 24px;
        }

        .logo-text {
          font-size: 20px;
          font-weight: 700;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .nav {
          display: flex;
          gap: 32px;
        }

        .nav a {
          color: #666;
          text-decoration: none;
          font-weight: 500;
          font-size: 15px;
          transition: color 0.2s;
        }

        .nav a:hover {
          color: #1a1a1a;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .contact-link {
          color: #666;
          text-decoration: none;
          font-size: 15px;
        }

        .cta-btn {
          padding: 12px 24px;
          border-radius: 8px;
          border: 1px solid #e6e6e6;
          background: white;
          color: #1a1a1a;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          text-decoration: none;
          display: inline-block;
        }

        .cta-btn.primary {
          background: #1a1a1a;
          color: white;
          border-color: #1a1a1a;
        }

        .cta-btn.secondary {
          background: transparent;
          border-color: #e6e6e6;
        }

        .cta-btn.large {
          padding: 16px 32px;
          font-size: 16px;
        }

        .cta-btn.xl {
          padding: 20px 40px;
          font-size: 18px;
          border-radius: 12px;
        }

        .cta-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        /* Hero Section */
        .hero {
          padding: 160px 0 100px;
          background: linear-gradient(135deg, #1e3a8a 0%, #3730a3 100%);
          color: white;
          position: relative;
          overflow: hidden;
        }

        .hero-content {
          max-width: 800px;
          text-align: center;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .hero-badge {
          display: inline-block;
          background: rgba(255, 255, 255, 0.1);
          color: white;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 32px;
          letter-spacing: 0.5px;
          backdrop-filter: blur(10px);
        }

        .hero-title {
          font-size: 64px;
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 24px;
          letter-spacing: -1.5px;
        }

        .gradient-text {
          background: linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-description {
          font-size: 20px;
          opacity: 0.9;
          margin-bottom: 48px;
          line-height: 1.6;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          justify-content: center;
          margin-bottom: 80px;
          flex-wrap: wrap;
        }

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          padding-top: 60px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .stat {
          text-align: center;
        }

        .stat-number {
          font-size: 40px;
          font-weight: 700;
          margin-bottom: 8px;
          background: linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .stat-label {
          font-size: 14px;
          opacity: 0.8;
          font-weight: 500;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .gradient-orb {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(96, 165, 250, 0.1) 0%, transparent 70%);
          border-radius: 50%;
        }

        /* Trust Bar - REDESIGNED */
        .trust-bar {
          padding: 80px 0;
          background: #f8fafc;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        }

        .trust-content {
          text-align: center;
        }

        .trust-label {
          font-size: 16px;
          color: #666;
          font-weight: 600;
          margin-bottom: 48px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .trust-logos {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
          align-items: center;
        }

        .trust-logo {
          position: relative;
          padding: 24px;
          border-radius: 16px;
          background: white;
          border: 1px solid #e1e5e9;
          transition: all 0.3s;
          min-height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .trust-logo:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .trust-logo-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          border-radius: 16px 16px 0 0;
        }

        .trust-logo-text {
          font-size: 16px;
          font-weight: 600;
          color: #1a1a1a;
          z-index: 2;
        }

        /* Section Header */
        .section-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .section-header h2 {
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 16px;
          letter-spacing: -1px;
        }

        .section-header p {
          font-size: 20px;
          color: #666;
          max-width: 600px;
          margin: 0 auto;
        }

        /* Services - STRIPE STYLE */
        .services {
          padding: 120px 0;
          background: white;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
          gap: 32px;
          margin-top: 60px;
        }

        .service-card {
          background: white;
          border-radius: 20px;
          border: 1px solid #e1e5e9;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .service-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 32px 64px rgba(0, 0, 0, 0.12);
          border-color: transparent;
        }

        .service-card-inner {
          padding: 40px;
          position: relative;
          z-index: 2;
        }

        .service-icon-wrapper {
          width: 80px;
          height: 80px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
          font-size: 32px;
          position: relative;
          overflow: hidden;
        }

        .service-icon-wrapper::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, var(--gradient-from), var(--gradient-to));
          opacity: 0.1;
        }

        .service-icon {
          position: relative;
          z-index: 2;
        }

        .service-card h3 {
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 16px;
          color: #1a1a1a;
        }

        .service-card p {
          color: #666;
          margin-bottom: 24px;
          line-height: 1.6;
          font-size: 16px;
        }

        .service-arrow {
          color: #667eea;
          transition: transform 0.3s;
        }

        .service-card:hover .service-arrow {
          transform: translateX(4px);
        }

        /* Advantages */
        .advantages {
          padding: 120px 0;
          background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
        }

        .advantages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 32px;
        }

        .advantage-card {
          background: white;
          padding: 40px;
          border-radius: 20px;
          border: 1px solid #e1e5e9;
          text-align: center;
          transition: all 0.3s;
        }

        .advantage-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .advantage-icon {
          font-size: 48px;
          margin-bottom: 24px;
        }

        .advantage-card h3 {
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 16px;
          color: #0c0c0cff;
        }

        .advantage-card p {
          color: #666;
          line-height: 1.6;
          font-size: 16px;
        }

        /* Stats Showcase - LIGHT BACKGROUND */
        .stats-showcase-light {
          padding: 100px 0;
          background: white;
          border-top: 1px solid #e1e5e9;
          border-bottom: 1px solid #e1e5e9;
        }

        .stats-content {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 80px;
          align-items: center;
        }

        .stats-text h2 {
          font-size: 42px;
          font-weight: 700;
          margin-bottom: 16px;
          line-height: 1.2;
          color: #1a1a1a;
        }

        .stats-text p {
          font-size: 18px;
          color: #666;
          line-height: 1.6;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 40px;
        }

        .stat-item {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 30px;
          background: #f8fafc;
          border-radius: 16px;
          border: 1px solid #e1e5e9;
          transition: all 0.3s;
        }

        .stat-item:hover {
          background: white;
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .stat-icon {
          font-size: 40px;
        }

        .stat-number {
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 4px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .stat-label {
          font-size: 16px;
          color: #666;
          font-weight: 500;
        }

        /* Pricing */
        .pricing {
          padding: 120px 0;
          background: white;
        }

        .pricing-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 32px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .pricing-card {
          background: white;
          padding: 40px;
          border-radius: 20px;
          border: 2px solid #f1f5f9;
          position: relative;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .pricing-card.featured {
          border-color: #667eea;
          background: linear-gradient(135deg, #ffffff 0%, #f8faff 100%);
          transform: scale(1.05);
          box-shadow: 0 20px 40px rgba(205, 25, 202, 0.15);
        }

        .plan-badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          padding: 8px 20px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .plan-badge.basic {
          background: #e2e8f0;
          color: #475569;
        }

        .plan-badge.popular {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .plan-badge.enterprise {
          background: #1a1a1a;
          color: white;
        }

        .plan-header {
          text-align: center;
          margin-bottom: 32px;
          padding-bottom: 32px;
          border-bottom: 2px solid #f1f5f9;
        }

        .plan-header h3 {
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 20px;
          color: #1a1a1a;
        }

        .price {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .amount {
          font-size: 48px;
          font-weight: 800;
          color: #1a1a1a;
          line-height: 1;
          margin-bottom: 8px;
        }

        .period {
          font-size: 16px;
          color: #666;
          font-weight: 500;
        }

        .plan-features {
          list-style: none;
          padding: 0;
          margin-bottom: 32px;
        }

        .plan-features li {
          padding: 12px 0;
          color: #666;
          border-bottom: 1px solid #f1f5f9;
          font-size: 16px;
        }

        .plan-features li:last-child {
          border-bottom: none;
        }

        .plan-btn {
          width: 100%;
          padding: 16px;
          border: 2px solid #e2e8f0;
          background: white;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          color: #475569;
        }

        .plan-btn.primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-color: transparent;
        }

        .plan-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
        }

        .plan-btn.primary:hover {
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
        }

        /* CTA */
        .cta {
          padding: 120px 0;
          background: linear-gradient(135deg, #1e3a8a 0%, #3730a3 100%);
          color: white;
          text-align: center;
        }

        .cta-content h2 {
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 24px;
          letter-spacing: -1px;
        }

        .cta-content p {
          font-size: 20px;
          opacity: 0.9;
          margin-bottom: 48px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .cta-actions {
          display: flex;
          gap: 16px;
          justify-content: center;
          margin-bottom: 48px;
          flex-wrap: wrap;
        }

        .cta-guarantees {
          display: flex;
          justify-content: center;
          gap: 24px;
          flex-wrap: wrap;
        }

        .guarantee {
          opacity: 0.9;
          font-size: 16px;
          background: rgba(255, 255, 255, 0.1);
          padding: 12px 20px;
          border-radius: 10px;
          backdrop-filter: blur(10px);
        }

        /* Footer */
        .footer {
          padding: 80px 0 40px;
          background: #1a1a1a;
          color: white;
        }

        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 60px;
          margin-bottom: 60px;
        }

        .footer-section h4 {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 20px;
          color: #999;
        }

        .footer-section a {
          display: block;
          color: #ccc;
          text-decoration: none;
          margin-bottom: 12px;
          transition: color 0.2s;
        }

        .footer-section a:hover {
          color: white;
        }

        .footer-section p {
          color: #ccc;
          margin-bottom: 12px;
        }

        .footer-bottom {
          border-top: 1px solid #333;
          padding-top: 40px;
          text-align: center;
          color: #999;
        }

        /* Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 20px;
        }

        .modal {
          background: white;
          padding: 40px;
          border-radius: 16px;
          max-width: 480px;
          width: 100%;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
        }

        .modal-header {
          position: relative;
          margin-bottom: 32px;
        }

        .modal-header h3 {
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .modal-header p {
          color: #666;
        }

        .close-btn {
          position: absolute;
          top: 0;
          right: 0;
          background: none;
          border: none;
          cursor: pointer;
          color: #666;
          padding: 8px;
        }

        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .input-group {
          display: flex;
          flex-direction: column;
        }

        .input-group input,
        .input-group select {
          padding: 16px;
          border: 1px solid #e6e6e6;
          border-radius: 8px;
          font-size: 16px;
          transition: border-color 0.2s;
        }

        .input-group input:focus,
        .input-group select:focus {
          outline: none;
          border-color: #667eea;
        }

        .submit-btn {
          background: #1a1a1a;
          color: white;
          border: none;
          padding: 16px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
          margin-top: 8px;
        }

        .submit-btn:hover {
          background: #333;
        }

        /* Gradient classes */
        .gradient-blue-500 {
          --gradient-from: #3b82f6;
          --gradient-to: #06b6d4;
        }

        .gradient-green-500 {
          --gradient-from: #10b981;
          --gradient-to: #059669;
        }

        .gradient-purple-500 {
          --gradient-from: #8b5cf6;
          --gradient-to: #ec4899;
        }

        .gradient-orange-500 {
          --gradient-from: #f59e0b;
          --gradient-to: #ef4444;
        }

        .gradient-indigo-500 {
          --gradient-from: #6366f1;
          --gradient-to: #3b82f6;
        }

        .gradient-yellow-500 {
          --gradient-from: #eab308;
          --gradient-to: #f59e0b;
        }

        /* Animations */
        .fade-in {
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.6s ease;
        }

        .fade-in.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .stats-content {
            grid-template-columns: 1fr;
            gap: 60px;
            text-align: center;
          }

          .stats-text h2 {
            font-size: 36px;
          }

          .pricing-card.featured {
            transform: none;
          }
        }

        @media (max-width: 768px) {
          .header-content {
            flex-direction: column;
            height: auto;
            padding: 20px 0;
            gap: 16px;
          }

          .nav {
            gap: 20px;
            flex-wrap: wrap;
            justify-content: center;
          }

          .header-actions {
            flex-direction: column;
            gap: 12px;
          }

          .hero {
            padding: 120px 0 60px;
          }

          .hero-title {
            font-size: 48px;
          }

          .hero-stats {
            grid-template-columns: repeat(2, 1fr);
            gap: 30px;
          }

          .trust-logos {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }

          .section-header h2 {
            font-size: 36px;
          }

          .services-grid {
            grid-template-columns: 1fr;
          }

          .advantages-grid {
            grid-template-columns: 1fr;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .stat-item {
            flex-direction: column;
            text-align: center;
          }

          .pricing-cards {
            grid-template-columns: 1fr;
          }

          .services {
            padding: 80px 0;
          }

          .advantages {
            padding: 80px 0;
          }

          .stats-showcase-light {
            padding: 80px 0;
          }

          .pricing {
            padding: 80px 0;
          }

          .cta-actions {
            flex-direction: column;
            align-items: center;
          }

          .cta-guarantees {
            flex-direction: column;
            gap: 12px;
          }
        }

        @media (max-width: 480px) {
          .service-card-inner {
            padding: 30px 24px;
          }

          .pricing-card {
            padding: 30px 24px;
          }

          .amount {
            font-size: 40px;
          }

          .hero-title {
            font-size: 36px;
          }

          .trust-logos {
            grid-template-columns: 1fr;
          }

          .advantage-card {
            padding: 30px 24px;
          }
        }
      `}</style>
    </div>
  );
}