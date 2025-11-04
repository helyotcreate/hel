'use client'

import { useState } from 'react'

export default function UsEu3pl() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    volume: '',
    message: ''
  })

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()
    alert('Спасибо! Мы свяжемся с вами для обсуждения 3PL услуг в США и ЕС.')
    // Здесь будет отправка на сервер
  }

  return (
    <div>
      {/* Упрощенная шапка для лендинга */}
      <header style={{
        backgroundColor: 'white', 
        padding: '20px',
        borderBottom: '1px solid #e5e5e5',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{fontSize: '24px', fontWeight: 'bold', color: '#dc2626'}}>
          <a href="/">HELYOT</a>
        </div>
        <button style={{
          backgroundColor: '#dc2626',
          color: 'white',
          padding: '10px 20px',
          borderRadius: '8px',
          border: 'none'
        }}>
          <a href="#contact" style={{color: 'white', textDecoration: 'none'}}>Получить расчет</a>
        </button>
      </header>

      {/* Герой-секция лендинга */}
      <section style={{
        background: 'linear-gradient(135deg, #991b1b 0%, #dc2626 100%)',
        color: 'white',
        padding: '100px 20px',
        textAlign: 'center'
      }}>
        <div style={{maxWidth: '800px', margin: '0 auto'}}>
          <h1 style={{fontSize: '48px', fontWeight: 'bold', marginBottom: '20px', lineHeight: '1.2'}}>
            3PL услуги в США и Европе
          </h1>
          <p style={{fontSize: '24px', marginBottom: '30px', opacity: 0.9}}>
            Полный цикл логистических услуг на рынках США и Европейского Союза
          </p>
          <div style={{display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap'}}>
            <button style={{
              backgroundColor: '#f59e0b',
              color: 'white',
              padding: '15px 30px',
              borderRadius: '8px',
              border: 'none',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>
              🇺🇸 США Расчет
            </button>
            <button style={{
              backgroundColor: '#3b82f6',
              color: 'white',
              padding: '15px 30px',
              borderRadius: '8px',
              border: 'none',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>
              🇪🇺 ЕС Расчет
            </button>
            <button style={{
              border: '2px solid white',
              color: 'white',
              padding: '15px 30px',
              borderRadius: '8px',
              backgroundColor: 'transparent',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>
              📞 Консультация
            </button>
          </div>
        </div>
      </section>

      {/* Секция покрытия */}
      <section style={{padding: '80px 20px', backgroundColor: '#f8fafc'}}>
        <div style={{maxWidth: '1200px', margin: '0 auto'}}>
          <h2 style={{fontSize: '36px', fontWeight: 'bold', textAlign: 'center', marginBottom: '60px'}}>
            География покрытия
          </h2>
          
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '50px'}}>
            {/* США */}
            <div style={{
              backgroundColor: 'white',
              padding: '40px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              textAlign: 'center'
            }}>
              <div style={{fontSize: '48px', marginBottom: '20px'}}>🇺🇸</div>
              <h3 style={{fontSize: '28px', fontWeight: 'bold', marginBottom: '20px', color: '#dc2626'}}>
                Соединенные Штаты
              </h3>
              <div style={{textAlign: 'left', color: '#6b7280', lineHeight: '1.8'}}>
                <p>🏭 <strong>Склады:</strong> Калифорния, Нью-Джерси, Техас, Иллинойс</p>
                <p>🚚 <strong>Доставка:</strong> 2-5 дней по США</p>
                <p>📦 <strong>Мощности:</strong> 50,000+ м² складских площадей</p>
                <p>🔧 <strong>Услуги:</strong> Фулфилмент, кросс-докинг, распределение</p>
              </div>
            </div>

            {/* Европа */}
            <div style={{
              backgroundColor: 'white',
              padding: '40px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              textAlign: 'center'
            }}>
              <div style={{fontSize: '48px', marginBottom: '20px'}}>🇪🇺</div>
              <h3 style={{fontSize: '28px', fontWeight: 'bold', marginBottom: '20px', color: '#3b82f6'}}>
                Европейский Союз
              </h3>
              <div style={{textAlign: 'left', color: '#6b7280', lineHeight: '1.8'}}>
                <p>🏭 <strong>Склады:</strong> Германия, Польша, Нидерланды, Бельгия</p>
                <p>🚚 <strong>Доставка:</strong> 1-3 дня по ЕС</p>
                <p>📦 <strong>Мощности:</strong> 30,000+ м² складских площадей</p>
                <p>🔧 <strong>Услуги:</strong> Таможенное оформление, распределение</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Секция преимуществ */}
      <section style={{padding: '80px 20px', backgroundColor: 'white'}}>
        <div style={{maxWidth: '1200px', margin: '0 auto'}}>
          <h2 style={{fontSize: '36px', fontWeight: 'bold', textAlign: 'center', marginBottom: '60px'}}>
            Преимущества работы с нами
          </h2>
          
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px'}}>
            {/* Преимущество 1 */}
            <div style={{textAlign: 'center', padding: '30px'}}>
              <div style={{
                backgroundColor: '#fef2f2',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                fontSize: '32px'
              }}>
                📊
              </div>
              <h3 style={{fontSize: '24px', fontWeight: 'bold', marginBottom: '15px'}}>Прозрачная аналитика</h3>
              <p style={{color: '#6b7280', lineHeight: '1.6'}}>
                Полный контроль через онлайн-панель: остатки, заказы, доставка в реальном времени
              </p>
            </div>

            {/* Преимущество 2 */}
            <div style={{textAlign: 'center', padding: '30px'}}>
              <div style={{
                backgroundColor: '#f0f9ff',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                fontSize: '32px'
              }}>
                🔄
              </div>
              <h3 style={{fontSize: '24px', fontWeight: 'bold', marginBottom: '15px'}}>API интеграция</h3>
              <p style={{color: '#6b7280', lineHeight: '1.6'}}>
                Легкая интеграция с Shopify, Amazon, WooCommerce и другими платформами
              </p>
            </div>

            {/* Преимущество 3 */}
            <div style={{textAlign: 'center', padding: '30px'}}>
              <div style={{
                backgroundColor: '#fefce8',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                fontSize: '32px'
              }}>
                🌍
              </div>
              <h3 style={{fontSize: '24px', fontWeight: 'bold', marginBottom: '15px'}}>Международная экспертиза</h3>
              <p style={{color: '#6b7280', lineHeight: '1.6'}}>
                10+ лет опыта работы на рынках США и ЕС. Знаем локальные особенности
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Секция с формой */}
      <section id="contact" style={{padding: '80px 20px', backgroundColor: '#f1f5f9'}}>
        <div style={{maxWidth: '800px', margin: '0 auto'}}>
          <h2 style={{fontSize: '36px', fontWeight: 'bold', textAlign: 'center', marginBottom: '60px'}}>
            Получить индивидуальный расчет
          </h2>
          
          <div style={{
            backgroundColor: 'white',
            padding: '50px',
            borderRadius: '12px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
          }}>
            <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}>
                <div>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '500'}}>Имя *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '16px'
                    }}
                  />
                </div>

                <div>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '500'}}>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '16px'
                    }}
                  />
                </div>
              </div>

              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}>
                <div>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '500'}}>Компания</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '16px'
                    }}
                  />
                </div>

                <div>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '500'}}>Месячный объем *</label>
                  <select
                    name="volume"
                    value={formData.volume}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '16px',
                      backgroundColor: 'white'
                    }}
                  >
                    <option value="">Выберите объем</option>
                    <option value="100-500">100-500 заказов/мес</option>
                    <option value="500-2000">500-2,000 заказов/мес</option>
                    <option value="2000-5000">2,000-5,000 заказов/мес</option>
                    <option value="5000+">5,000+ заказов/мес</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{display: 'block', marginBottom: '8px', fontWeight: '500'}}>Дополнительная информация</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '16px',
                    resize: 'vertical'
                  }}
                  placeholder="Расскажите о ваших потребностях в логистике..."
                />
              </div>

              <button
                type="submit"
                style={{
                  backgroundColor: '#dc2626',
                  color: 'white',
                  padding: '15px 30px',
                  borderRadius: '8px',
                  border: 'none',
                  fontWeight: 'bold',
                  fontSize: '18px',
                  marginTop: '10px',
                  width: '100%'
                }}
              >
                📋 Получить расчет для США/ЕС
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Финальная CTA секция */}
      <section style={{
        background: 'linear-gradient(135deg, #991b1b 0%, #dc2626 100%)',
        color: 'white',
        padding: '80px 20px',
        textAlign: 'center'
      }}>
        <div style={{maxWidth: '600px', margin: '0 auto'}}>
          <h2 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '20px'}}>
            Готовы выйти на рынки США и Европы?
          </h2>
          <p style={{fontSize: '18px', marginBottom: '30px', opacity: 0.9}}>
            Начните с бесплатной консультации от наших экспертов по международной логистике
          </p>
          <div style={{display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap'}}>
            <button style={{
              backgroundColor: '#f59e0b',
              color: 'white',
              padding: '15px 30px',
              borderRadius: '8px',
              border: 'none',
              fontWeight: 'bold',
              fontSize: '16px'
            }}>
              📞 Бесплатная консультация
            </button>
            <button style={{
              border: '2px solid white',
              color: 'white',
              padding: '15px 30px',
              borderRadius: '8px',
              backgroundColor: 'transparent',
              fontWeight: 'bold',
              fontSize: '16px'
            }}>
              💬 Написать в Telegram
            </button>
          </div>
        </div>
      </section>

      {/* Упрощенный подвал для лендинга */}
      <footer style={{
        backgroundColor: '#0f172a',
        color: 'white',
        padding: '40px 20px',
        textAlign: 'center'
      }}>
        <div style={{maxWidth: '600px', margin: '0 auto'}}>
          <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '15px'}}>HELYOT</h3>
          <p style={{color: '#94a3b8', marginBottom: '20px'}}>
            Международные 3PL решения для США и Европы
          </p>
          <div style={{color: '#94a3b8', fontSize: '14px'}}>
            <p>📞 +7 (999) 999-99-99</p>
            <p>✉️ us-eu@helyot.com</p>
          </div>
          <div style={{
            borderTop: '1px solid #334155',
            marginTop: '30px',
            paddingTop: '20px',
            color: '#94a3b8'
          }}>
            <p>© 2024 Helyot. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}