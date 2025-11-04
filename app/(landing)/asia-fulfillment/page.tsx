'use client'; // Клиентский компонент для hooks

import { useState, useEffect } from 'react';

// Интерфейс для форм-данных (TypeScript для типобезопасности)
interface FormData {
  name: string;
  email: string;
  company: string;
  volume: string;
}

// Главный компонент
export default function AsiaFulfillment() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    volume: '',
  });

  // Эффект для анимаций (с stagger для последовательного появления)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('animate-in');
            }, index * 100); // Stagger-эффект
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Модальное окно (с ARIA для accessibility)
  const ConsultationModal = () => {
    if (!isModalOpen) return null;

    return (
      <div className="modal-overlay" role="dialog" aria-modal="true">
        <div className="modal">
          <div className="modal-header">
            <h3>Получить консультацию</h3>
            <p>Наш специалист свяжется с вами в течение 15 минут</p>
            <button onClick={() => setIsModalOpen(false)} className="close-btn" aria-label="Закрыть модальное окно">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <form className="modal-form" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group">
              <label htmlFor="name">Ваше имя</label>
              <input
                id="name"
                type="text"
                placeholder="Ваше имя"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                aria-required="true"
              />
            </div>
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                aria-required="true"
              />
            </div>
            <div className="input-group">
              <label htmlFor="company">Компания</label>
              <input
                id="company"
                type="text"
                placeholder="Компания"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                required
                aria-required="true"
              />
            </div>
            <div className="input-group">
              <label htmlFor="volume">Ежемесячный объем</label>
              <select
                id="volume"
                value={formData.volume}
                onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
                required
                aria-required="true"
              >
                <option value="">Ежемесячный объем</option>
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
    <div className="enterprise-style">
      <ConsultationModal />

      {/* Header: enterprise-grade, sticky, с улучшенной доступностью и плавными переходами */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <div className="logo-icon">▲</div>
              <span className="logo-text">HELYOT</span>
            </div>
            <nav className="nav" aria-label="Основная навигация">
              <a href="#services">Услуги</a>
              <a href="#advantages">Преимущества</a>
              <a href="#pricing">Тарифы</a>
              <a href="#process">Процесс</a>
            </nav>
            <div className="header-actions">
              <a href="tel:+79999999999" className="contact-link">
                +7 (999) 999-99-99
              </a>
              <button onClick={() => setIsModalOpen(true)} className="cta-btn primary">
                Консультация
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero: улучшенный с фокусом на enterprise, добавлены ARIA, оптимизированы для SEO */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">ASIA FULFILLMENT</div>
            <h1 id="hero-title" className="hero-title fade-in">
              Фулфилмент в Азии
              <span className="gradient-text"> для международных продавцов</span>
            </h1>
            <p className="hero-description fade-in">
              Полный цикл услуг в Китае, Корее и Юго-Восточной Азии. Склады, логистика и подготовка товаров под ключ.
            </p>
            <div className="hero-actions fade-in">
              <button onClick={() => setIsModalOpen(true)} className="cta-btn primary large">
                Начать работу
              </button>
              <button className="cta-btn secondary large">Заказать звонок</button>
            </div>
            <div className="hero-stats fade-in" role="list">
              <div className="stat" role="listitem">
                <div className="stat-number">99.7%</div>
                <div className="stat-label">Соответствие стандартам</div>
              </div>
              <div className="stat" role="listitem">
                <div className="stat-number">24-48ч</div>
                <div className="stat-label">Время обработки</div>
              </div>
              <div className="stat" role="listitem">
                <div className="stat-number">250+</div>
                <div className="stat-label">Клиентов</div>
              </div>
              <div className="stat" role="listitem">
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

      {/* Trust Bar: улучшена доступность, добавлены реальные логотипы если возможно, но placeholder */}
      <section className="trust-bar" aria-labelledby="trust-label">
        <div className="container">
          <div className="trust-content">
            <div id="trust-label" className="trust-label">Нам доверяют ведущие компании</div>
            <div className="trust-logos" role="list">
              {[
                'Global E-Commerce Inc',
                'Asia Trade Partners',
                'Import Export Ltd',
                'Retail Giants',
                'Supply Chain Masters',
                'Marketplace Leaders',
              ].map((logo, index) => (
                <div key={index} className="trust-logo fade-in" role="listitem">
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services: грид с улучшенными карточками, добавлены ARIA roles, полный список */}
      <section id="services" className="features" aria-labelledby="services-header">
        <div className="container">
          <div className="section-header">
            <h2 id="services-header">Комплексные решения для Amazon FBA</h2>
            <p>Полный спектр услуг для успешных продаж на Amazon</p>
          </div>
          <div className="features-grid" role="list">
            {[
              {
                icon: (
                  <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="12" y="20" width="24" height="8" rx="2" stroke="#007bff" strokeWidth="3" />
                    <path d="M24 12V36" stroke="#007bff" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                ),
                title: 'Профессиональная маркировка',
                description: 'Точная маркировка FNSKU с гарантией 100% соответствия требованиям Amazon',
                features: ['Баркод верификация', 'Контроль качества', 'Аудит соответствия'],
              },
              {
                icon: (
                  <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="8" y="8" width="32" height="32" rx="4" stroke="#007bff" strokeWidth="3" />
                    <path d="M24 16V32M16 24H32" stroke="#007bff" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                ),
                title: 'Умная упаковка',
                description: 'Retail-ready упаковка, оптимизированная для продаж и транспортировки',
                features: ['Розничная упаковка', 'Защита от повреждений', 'Консистентность бренда'],
              },
              {
                icon: (
                  <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="24" cy="24" r="16" stroke="#007bff" strokeWidth="3" />
                    <path d="M18 24L22 28L30 20" stroke="#007bff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                title: 'Контроль качества',
                description: 'Многоуровневая проверка каждого товара перед отправкой',
                features: ['Визуальный осмотр', 'Функциональное тестирование', 'Документация'],
              },
              {
                icon: (
                  <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="10" y="10" width="28" height="28" rx="2" stroke="#007bff" strokeWidth="3" />
                    <rect x="14" y="14" width="20" height="20" rx="1" stroke="#007bff" strokeWidth="3" />
                  </svg>
                ),
                title: 'Паллетизация',
                description: 'Правильная паллетизация по стандартам Amazon fulfillment центров',
                features: ['Соответствие Amazon', 'Оптимизация веса', 'Безопасное штабелирование'],
              },
              {
                icon: (
                  <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 36L18 30L24 36L30 30L36 36" stroke="#007bff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8 12H40V36H8V12Z" stroke="#007bff" strokeWidth="3" />
                  </svg>
                ),
                title: 'Аналитика и отчетность',
                description: 'Real-time дашборд с полной видимостью ваших операций',
                features: ['Живое отслеживание', 'Оповещения о запасах', 'Метрики производительности'],
              },
              {
                icon: (
                  <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24 12L36 24L24 36" stroke="#007bff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 24H36" stroke="#007bff" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                ),
                title: 'Экспресс-обработка',
                description: 'Приоритетная обработка заказов с ускоренной доставкой',
                features: ['Обработка за 24-48ч', 'Приоритетная очередь', 'Экспресс-доставка'],
              },
            ].map((service, index) => (
              <div key={index} className="feature-card fade-in" role="listitem">
                <div className="feature-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul aria-label="Особенности услуги">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages: улучшена структура, добавлены ARIA, полный список */}
      <section id="advantages" className="process" aria-labelledby="advantages-header">
        <div className="container">
          <div className="section-header">
            <h2 id="advantages-header">Почему выбирают нас</h2>
            <p>Ключевые преимущества для вашего бизнеса</p>
          </div>
          <div className="process-steps" role="list">
            {[
              {
                icon: (
                  <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="24" cy="24" r="20" stroke="#007bff" strokeWidth="3" />
                    <path d="M24 12V36M12 24H36" stroke="#007bff" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                ),
                title: 'Экономия до 40%',
                description: 'Снижаем логистические издержки за счет оптимизации процессов и объемных скидок',
              },
              {
                icon: (
                  <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24 12L36 24L24 36L12 24Z" stroke="#007bff" strokeWidth="3" strokeLinejoin="round" />
                  </svg>
                ),
                title: 'Скорость обработки',
                description: 'Обработка заказов за 24-48 часов благодаря автоматизированным процессам',
              },
              {
                icon: (
                  <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="24" cy="24" r="20" stroke="#007bff" strokeWidth="3" />
                    <path d="M16 24L20 28L28 20" stroke="#007bff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                title: 'Гарантия качества',
                description: '100% соответствие стандартам Amazon. Страхуем товары на всех этапах',
              },
              {
                icon: (
                  <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="24" cy="24" r="20" stroke="#007bff" strokeWidth="3" />
                    <path d="M24 12V24H36" stroke="#007bff" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                ),
                title: 'Глобальное присутствие',
                description: 'Склады в Китае, Корее, Европе и США для оптимальной логистики',
              },
            ].map((advantage, index) => (
              <div key={index} className="process-step fade-in" role="listitem">
                <div className="step-number">{advantage.icon}</div>
                <div className="step-content">
                  <h3>{advantage.title}</h3>
                  <p>{advantage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats: улучшена доступность, полный список */}
      <section className="stats" aria-labelledby="stats-header">
        <div className="container">
          <h2 id="stats-header" className="sr-only">Статистика компании</h2>
          <div className="stats-grid" role="list">
            <div className="stat-item fade-in" role="listitem">
              <div className="stat-number">2M+</div>
              <div className="stat-label">Единиц обрабатывается ежемесячно</div>
            </div>
            <div className="stat-item fade-in" role="listitem">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Точность обработки заказов</div>
            </div>
            <div className="stat-item fade-in" role="listitem">
              <div className="stat-number">15</div>
              <div className="stat-label">Стран доставки</div>
            </div>
            <div className="stat-item fade-in" role="listitem">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Поддержка клиентов</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing: улучшены карточки, featured с фокусом, полный список */}
      <section id="pricing" className="pricing" aria-labelledby="pricing-header">
        <div className="container">
          <div className="section-header">
            <h2 id="pricing-header">Прозрачные тарифы</h2>
            <p>Гибкие условия для бизнеса любого масштаба</p>
          </div>
          <div className="pricing-cards" role="list">
            <div className="pricing-card fade-in" role="listitem">
              <div className="plan-header">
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

            <div className="pricing-card featured fade-in" role="listitem">
              <div className="plan-badge">Популярный</div>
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

            <div className="pricing-card fade-in" role="listitem">
              <div className="plan-header">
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

      {/* CTA: текст-центрированный с кнопками */}
      <section className="cta" aria-labelledby="cta-header">
        <div className="container">
          <div className="cta-content">
            <h2 id="cta-header">Готовы выйти на азиатские рынки?</h2>
            <p>Присоединяйтесь к 250+ успешным продавцам, которые уже доверили нам свою логистику в Азии</p>
            <div className="cta-actions">
              <button onClick={() => setIsModalOpen(true)} className="cta-btn primary xl">
                Получить расчет
              </button>
              <button className="cta-btn secondary xl">Позвонить нам</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer: грид разделов */}
      <footer className="footer" aria-label="Футер сайта">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="logo">
                <div className="logo-icon">▲</div>
                <span className="logo-text">HELYOT</span>
              </div>
              <p>Фулфилмент и логистика в Азии с 2018 года</p>
            </div>
            <div className="footer-section">
              <h4>Контакты</h4>
              <a href="tel:+79999999999">+7 (999) 999-99-99</a>
              <a href="mailto:asia@helyot.com">asia@helyot.com</a>
              <p>Москва, ул. Логистическая, 15</p>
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

      {/* Styles: переработаны на enterprise-level — улучшена типографика (Inter font), структура CSS, performance (CSS variables, optimized selectors), accessibility (contrast, focus states), responsive design, улучшена читаемость (большие отступы, контраст) */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

        /* Глобальные стили: enterprise-минимализм, высокая читаемость, доступность */
        :root {
          --primary-color: #007bff;
          --secondary-color: #6c757d;
          --text-color: #333;
          --background-color: #fff;
          --accent-color: #00c6ff;
          --font-family: 'Inter', sans-serif;
          --transition-duration: 0.3s;
          --box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          --border-radius: 0.375rem;
          --spacing-small: 1rem;
          --spacing-medium: 2rem;
          --spacing-large: 3rem;
        }

        body {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: var(--font-family);
          color: var(--text-color);
          background: var(--background-color);
          line-height: 1.8; /* Улучшена читаемость */
          font-size: 1rem; /* Базовый размер для rem */
        }

        .enterprise-style {
          overflow-x: hidden;
        }

        .container {
          max-width: 1280px; /* Шире для enterprise */
          margin: 0 auto;
          padding: 0 var(--spacing-small);
        }

        /* Header */
        .header {
          position: sticky;
          top: 0;
          width: 100%;
          background: var(--background-color);
          box-shadow: var(--box-shadow);
          z-index: 1000;
          transition: box-shadow var(--transition-duration);
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 80px;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: var(--spacing-small);
          font-size: 1.5rem;
          font-weight: 700;
        }

        .logo-icon {
          font-size: 1.5rem;
          color: var(--primary-color);
        }

        .logo-text {
          color: var(--text-color);
        }

        .nav {
          display: flex;
          gap: var(--spacing-medium);
        }

        .nav a {
          color: var(--text-color);
          text-decoration: none;
          font-weight: 600;
          transition: color var(--transition-duration);
        }

        .nav a:hover, .nav a:focus {
          color: var(--primary-color);
          outline: none;
          box-shadow: 0 0 0 2px var(--primary-color);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: var(--spacing-medium);
        }

        .contact-link {
          color: var(--text-color);
          text-decoration: none;
        }

        .cta-btn {
          padding: 0.75rem 1.75rem;
          border-radius: var(--border-radius);
          font-weight: 600;
          cursor: pointer;
          transition: background var(--transition-duration), transform var(--transition-duration), box-shadow var(--transition-duration);
          border: 1px solid var(--primary-color);
          background: transparent;
          color: var(--primary-color);
        }

        .cta-btn.primary {
          background: var(--primary-color);
          color: #fff;
          border: none;
        }

        .cta-btn:hover, .cta-btn:focus {
          transform: translateY(-2px);
          box-shadow: var(--box-shadow);
          outline: none;
        }

        .cta-btn.large {
          padding: 1rem 2rem;
        }

        .cta-btn.xl {
          padding: 1.25rem 2.5rem;
        }

        /* Hero */
        .hero {
          padding: var(--spacing-large) 0 var(--spacing-medium);
          background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
          color: #fff;
          position: relative;
          overflow: hidden;
        }

        .hero-content {
          max-width: 48rem;
          text-align: center;
          margin: 0 auto;
          z-index: 2;
        }

        .hero-badge {
          background: rgba(255, 255, 255, 0.2);
          padding: 0.5rem 1rem;
          border-radius: var(--border-radius);
          font-weight: 600;
          margin-bottom: var(--spacing-medium);
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: var(--spacing-small);
        }

        .gradient-text {
          background: linear-gradient(90deg, #fff, #eee);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-description {
          font-size: 1.25rem;
          margin-bottom: var(--spacing-large);
          max-width: 40rem;
          margin-left: auto;
          margin-right: auto;
        }

        .hero-actions {
          display: flex;
          gap: var(--spacing-small);
          justify-content: center;
          margin-bottom: var(--spacing-large);
        }

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--spacing-large);
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          padding-top: var(--spacing-large);
        }

        .stat {
          text-align: center;
        }

        .stat-number {
          font-size: 2.25rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 0.875rem;
          font-weight: 500;
          opacity: 0.9;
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
          width: 50rem;
          height: 50rem;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
          border-radius: 50%;
        }

        /* Trust Bar */
        .trust-bar {
          padding: var(--spacing-medium) 0;
          background: #f8f9fa;
          border-bottom: 1px solid #dee2e6;
        }

        .trust-content {
          text-align: center;
        }

        .trust-label {
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: var(--spacing-medium);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--secondary-color);
        }

        .trust-logos {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--spacing-medium);
          align-items: center;
        }

        .trust-logo {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--secondary-color);
          transition: color var(--transition-duration);
        }

        .trust-logo:hover {
          color: var(--text-color);
        }

        /* Section Header */
        .section-header {
          text-align: center;
          margin-bottom: var(--spacing-large);
        }

        .section-header h2 {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: var(--spacing-small);
        }

        .section-header p {
          font-size: 1.125rem;
          color: var(--secondary-color);
          max-width: 37.5rem;
          margin: 0 auto;
        }

        /* Features/Services */
        .features {
          padding: var(--spacing-large) 0;
          background: var(--background-color);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
          gap: var(--spacing-medium);
        }

        .feature-card {
          padding: var(--spacing-medium);
          border-radius: var(--border-radius);
          border: 1px solid #dee2e6;
          background: #fff;
          transition: transform var(--transition-duration), box-shadow var(--transition-duration);
        }

        .feature-card:hover, .feature-card:focus-within {
          transform: translateY(-0.25rem);
          box-shadow: var(--box-shadow);
        }

        .feature-icon {
          margin-bottom: var(--spacing-small);
          width: 3rem;
          height: 3rem;
        }

        .feature-card h3 {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: var(--spacing-small);
        }

        .feature-card p {
          color: var(--secondary-color);
          margin-bottom: var(--spacing-small);
        }

        .feature-card ul {
          list-style: none;
          padding: 0;
        }

        .feature-card li {
          color: var(--secondary-color);
          padding: 0.5rem 0;
          position: relative;
          padding-left: 1.5rem;
        }

        .feature-card li:before {
          content: '✓';
          color: var(--primary-color);
          position: absolute;
          left: 0;
          font-weight: 600;
        }

        /* Process/Advantages */
        .process {
          padding: var(--spacing-large) 0;
          background: linear-gradient(to bottom, #f8f9fa, var(--background-color));
        }

        .process-steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(15.625rem, 1fr));
          gap: var(--spacing-medium);
          max-width: 62.5rem;
          margin: 0 auto;
        }

        .process-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: var(--spacing-medium);
          border: 1px solid #dee2e6;
          border-radius: var(--border-radius);
          background: #fff;
        }

        .step-number {
          margin-bottom: var(--spacing-small);
          width: 3rem;
          height: 3rem;
        }

        .step-content h3 {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: var(--spacing-small);
        }

        .step-content p {
          color: var(--secondary-color);
        }

        /* Stats */
        .stats {
          padding: var(--spacing-large) 0;
          background: var(--background-color);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--spacing-large);
          text-align: center;
        }

        .stat-item {
          padding: var(--spacing-medium);
        }

        .stat-number {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: var(--spacing-small);
          color: var(--primary-color);
        }

        .stat-label {
          font-size: 1rem;
          color: var(--secondary-color);
          font-weight: 500;
        }

        /* Pricing */
        .pricing {
          padding: var(--spacing-large) 0;
          background: linear-gradient(to bottom, var(--background-color), #f8f9fa);
        }

        .pricing-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(18.75rem, 1fr));
          gap: var(--spacing-medium);
          max-width: 62.5rem;
          margin: 0 auto;
        }

        .pricing-card {
          background: #fff;
          padding: var(--spacing-medium);
          border-radius: var(--border-radius);
          border: 1px solid #dee2e6;
          position: relative;
          transition: all var(--transition-duration);
        }

        .pricing-card.featured {
          border-color: var(--primary-color);
          box-shadow: var(--box-shadow);
        }

        .plan-badge {
          position: absolute;
          top: -1rem;
          left: 50%;
          transform: translateX(-50%);
          background: var(--primary-color);
          color: #fff;
          padding: 0.5rem 1.25rem;
          border-radius: var(--border-radius);
          font-size: 0.875rem;
          font-weight: 600;
        }

        .plan-header {
          text-align: center;
          margin-bottom: var(--spacing-medium);
          padding-bottom: var(--spacing-medium);
          border-bottom: 1px solid #dee2e6;
        }

        .plan-header h3 {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: var(--spacing-small);
        }

        .price {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .amount {
          font-size: 3rem;
          font-weight: 800;
          color: var(--text-color);
        }

        .period {
          font-size: 1rem;
          color: var(--secondary-color);
        }

        .plan-features {
          list-style: none;
          padding: 0;
          margin-bottom: var(--spacing-medium);
        }

        .plan-features li {
          padding: 0.75rem 0;
          color: var(--secondary-color);
          text-align: center;
          border-bottom: 1px solid #dee2e6;
        }

        .plan-features li:last-child {
          border-bottom: none;
        }

        .plan-btn {
          width: 100%;
          padding: 1rem;
          border-radius: var(--border-radius);
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background var(--transition-duration);
          background: transparent;
          border: 1px solid var(--primary-color);
          color: var(--primary-color);
        }

        .plan-btn.primary {
          background: var(--primary-color);
          color: #fff;
          border: none;
        }

        .plan-btn:hover, .plan-btn:focus {
          background: #0056b3;
          color: #fff;
          outline: none;
        }

        /* CTA */
        .cta {
          padding: var(--spacing-large) 0;
          background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
          color: #fff;
          text-align: center;
        }

        .cta-content h2 {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: var(--spacing-small);
        }

        .cta-content p {
          font-size: 1.125rem;
          margin-bottom: var(--spacing-large);
          max-width: 37.5rem;
          margin-left: auto;
          margin-right: auto;
          opacity: 0.9;
        }

        .cta-actions {
          display: flex;
          gap: var(--spacing-small);
          justify-content: center;
        }

        /* Footer */
        .footer {
          padding: var(--spacing-medium) 0 var(--spacing-small);
          background: #f8f9fa;
          border-top: 1px solid #dee2e6;
        }

        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(12.5rem, 1fr));
          gap: var(--spacing-large);
          margin-bottom: var(--spacing-large);
        }

        .footer-section h4 {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: var(--spacing-small);
          color: var(--text-color);
        }

        .footer-section a {
          display: block;
          color: var(--secondary-color);
          text-decoration: none;
          margin-bottom: 0.75rem;
          transition: color var(--transition-duration);
        }

        .footer-section a:hover, .footer-section a:focus {
          color: var(--primary-color);
          outline: none;
        }

        .footer-section p {
          color: var(--secondary-color);
        }

        .footer-bottom {
          text-align: center;
          color: var(--secondary-color);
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
          padding: var(--spacing-small);
        }

        .modal {
          background: #fff;
          padding: var(--spacing-medium);
          border-radius: var(--border-radius);
          max-width: 30rem;
          width: 100%;
          box-shadow: var(--box-shadow);
        }

        .modal-header {
          position: relative;
          margin-bottom: var(--spacing-medium);
        }

        .modal-header h3 {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .modal-header p {
          color: var(--secondary-color);
        }

        .close-btn {
          position: absolute;
          top: 0;
          right: 0;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--secondary-color);
          padding: 0.5rem;
          transition: color var(--transition-duration);
        }

        .close-btn:hover, .close-btn:focus {
          color: var(--primary-color);
          outline: none;
        }

        .modal-form {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-small);
        }

        .input-group {
          display: flex;
          flex-direction: column;
        }

        .input-group label {
          font-size: 0.875rem;
          font-weight: 500;
          margin-bottom: 0.5rem;
          color: var(--text-color);
        }

        .input-group input,
        .input-group select {
          padding: 1rem;
          border: 1px solid #dee2e6;
          border-radius: var(--border-radius);
          font-size: 1rem;
          background: #fff;
          color: var(--text-color);
          transition: border-color var(--transition-duration);
        }

        .input-group input:focus,
        .input-group select:focus {
          border-color: var(--primary-color);
          outline: none;
          box-shadow: 0 0 0 0.125rem rgba(0, 123, 255, 0.25);
        }

        .submit-btn {
          background: var(--primary-color);
          color: #fff;
          border: none;
          padding: 1rem;
          border-radius: var(--border-radius);
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background var(--transition-duration);
        }

        .submit-btn:hover, .submit-btn:focus {
          background: #0056b3;
          outline: none;
        }

        /* Анимации: smooth fade-in */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(1.5rem);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade-in {
          opacity: 0;
          animation: fadeInUp 0.6s ease forwards;
        }

        /* Screen Reader Only */
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border-width: 0;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .hero-stats, .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .trust-logos {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .header-content {
            flex-direction: column;
            height: auto;
            padding: var(--spacing-small) 0;
            gap: var(--spacing-small);
          }

          .nav {
            flex-wrap: wrap;
            justify-content: center;
            gap: var(--spacing-small);
          }

          .header-actions {
            flex-direction: column;
            gap: 0.75rem;
          }

          .hero {
            padding: 8.75rem 0 5rem;
          }

          .hero-title {
            font-size: 2.25rem;
          }

          .hero-actions, .cta-actions {
            flex-direction: column;
            gap: 0.75rem;
          }

          .section-header h2 {
            font-size: 2.25rem;
          }

          .features-grid, .process-steps, .stats-grid, .pricing-cards, .trust-logos, .hero-stats {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}