'use client'

import { use } from 'react'

const blogPosts = {
  'optimize-ecommerce-logistics': {
    id: 1,
    title: "Оптимизация логистики для e-commerce: 5 шагов к снижению затрат на 30%",
    excerpt: "Практическое руководство по оптимизации цепочки поставок для интернет-магазинов",
    date: "15 декабря 2024",
    readTime: "6 мин",
    category: "E-commerce",
    content: `
      <h2>Введение: Почему логистика решает всё в e-commerce</h2>
      <p>В современном e-commerce эффективная логистика — это не просто расходы, а стратегическое преимущество. По нашим данным, оптимизация цепочки поставок может увеличить маржинальность на 15-30%.</p>
      
      <div style="background-color: var(--green-50); padding: 20px; border-radius: 8px; border-left: 4px solid var(--accent-color); margin: 20px 0;">
        <strong>Ключевая статистика:</strong> Компании, инвестирующие в оптимизацию логистики, показывают на 40% более высокую лояльность клиентов.
      </div>

      <h2>Шаг 1: Анализ текущей цепочки поставок</h2>
      <p>Перед оптимизацией необходимо понять текущее состояние. Мы рекомендуем:</p>
      <ul>
        <li><strong>Картирование процессов:</strong> Визуализируйте всю цепочку от поставщика до клиента</li>
        <li><strong>Анализ затрат:</strong> Разбейте расходы по каждому этапу</li>
        <li><strong>Измерение времени:</strong> Зафиксируйте время выполнения каждого процесса</li>
      </ul>

      <h2>Шаг 2: Автоматизация складских процессов</h2>
      <p>Внедрение WMS (Warehouse Management System) позволяет:</p>
      <ul>
        <li>Сократить время подбора заказов на 60%</li>
        <li>Уменьшить количество ошибок до 0.1%</li>
        <li>Оптимизировать использование складского пространства</li>
      </ul>

      <h2>Шаг 3: Оптимизация упаковки и доставки</h2>
      <p>Правильная упаковка — это искусство. Наши рекомендации:</p>
      <ul>
        <li>Использовать адаптивную упаковку под размер товара</li>
        <li>Внедрить многоразовую упаковку для экологичности</li>
        <li>Оптимизировать вес посылок для снижения стоимости доставки</li>
      </ul>

      <h2>Шаг 4: Интеграция с маркетплейсами</h2>
      <p>API-интеграция с Amazon, Ozon, Wildberries позволяет:</p>
      <ul>
        <li>Автоматизировать обработку заказов</li>
        <li>Синхронизировать остатки в реальном времени</li>
        <li>Снизить количество отмен из-за несоответствия остатков</li>
      </ul>

      <h2>Шаг 5: Постоянный мониторинг и улучшение</h2>
      <p>Оптимизация — непрерывный процесс. Ключевые метрики для отслеживания:</p>
      <ul>
        <li>Время от заказа до отгрузки</li>
        <li>Стоимость доставки на единицу товара</li>
        <li>Уровень удовлетворенности клиентов (NPS)</li>
      </ul>

      <h2>Реальный кейс: Снижение затрат на 32%</h2>
      <p>Для нашего клиента — интернет-магазина электроники — мы реализовали:</p>
      <ul>
        <li>Автоматизацию процессов на складе</li>
        <li>Оптимизацию упаковки</li>
        <li>Интеграцию с 5 маркетплейсами</li>
      </ul>
      <p><strong>Результат:</strong> Снижение логистических затрат на 32%, увеличение скорости доставки на 45%.</p>

      <h2>Заключение</h2>
      <p>Оптимизация логистики — это инвестиция, которая окупается многократно. Начните с анализа и постепенно внедряйте изменения.</p>
    `
  },
  'amazon-fba-fbm-europe': {
    id: 2,
    title: "Amazon FBA vs FBM в Европе: полный анализ для российских бизнесов",
    excerpt: "Подробное сравнение двух моделей работы с Amazon. Какая подходит именно вам и как избежать штрафов.",
    date: "12 декабря 2024",
    readTime: "8 мин",
    category: "Amazon",
    content: `
      <h2>Введение: Европейский Amazon — новые возможности</h2>
      <p>Европейский рынок Amazon открывает огромные возможности для российских бизнесов, но требует понимания местных особенностей.</p>

      <h2>Что такое FBA (Fulfillment by Amazon)</h2>
      <p>FBA — это модель, при которой Amazon полностью берет на себя хранение, упаковку и доставку ваших товаров.</p>

      <h3>Преимущества FBA:</h3>
      <ul>
        <li>✅ Бесплатная доставка для Prime клиентов</li>
        <li>✅ Высокий рейтинг доверия</li>
        <li>✅ Мультиканальные возможности выполнения</li>
        <li>✅ Простая обработка возвратов</li>
      </ul>

      <h3>Недостатки FBA:</h3>
      <ul>
        <li>❌ Высокие комиссии за хранение</li>
        <li>❌ Сложность управления остатками</li>
        <li>❌ Дополнительные fees за long-term storage</li>
        <li>❌ Меньший контроль над процессом</li>
      </ul>

      <h2>Что такое FBM (Fulfillment by Merchant)</h2>
      <p>FBM — модель, при которой вы самостоятельно управляете хранением и доставкой товаров.</p>

      <h3>Преимущества FBM:</h3>
      <ul>
        <li>✅ Полный контроль над процессом</li>
        <li>✅ Гибкая система ценообразования</li>
        <li>✅ Возможность брендирования упаковки</li>
        <li>✅ Прямой контакт с клиентами</li>
      </ul>

      <h3>Недостатки FBM:</h3>
      <ul>
        <li>❌ Нет Prime доставки</li>
        <li>❌ Более низкий рейтинг в поиске</li>
        <li>❌ Сложность масштабирования</li>
        <li>❌ Ответственность за возвраты</li>
      </ul>

      <h2>Сравнительная таблица: FBA vs FBM</h2>
      <div style="overflow-x: auto;">
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <thead>
            <tr style="background-color: var(--green-50);">
              <th style="padding: 12px; border: 1px solid var(--border); text-align: left;">Параметр</th>
              <th style="padding: 12px; border: 1px solid var(--border); text-align: left;">FBA</th>
              <th style="padding: 12px; border: 1px solid var(--border); text-align: left;">FBM</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 12px; border: 1px solid var(--border);">Стоимость</td>
              <td style="padding: 12px; border: 1px solid var(--border);">Выше на 15-25%</td>
              <td style="padding: 12px; border: 1px solid var(--border);">Ниже, но требует инвестиций в инфраструктуру</td>
            </tr>
            <tr style="background-color: var(--green-25);">
              <td style="padding: 12px; border: 1px solid var(--border);">Контроль</td>
              <td style="padding: 12px; border: 1px solid var(--border);">Ограниченный</td>
              <td style="padding: 12px; border: 1px solid var(--border);">Полный</td>
            </tr>
            <tr>
              <td style="padding: 12px; border: 1px solid var(--border);">Масштабирование</td>
              <td style="padding: 12px; border: 1px solid var(--border);">Простое</td>
              <td style="padding: 12px; border: 1px solid var(--border);">Сложное</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Гибридная модель: Лучшее из двух миров</h2>
      <p>Многие успешные продавцы используют гибридный подход:</p>
      <ul>
        <li>FBA для быстропродаваемых товаров</li>
        <li>FBM для товаров с сезонным спросом</li>
        <li>FBA для европейских рынков, FBM для локальных</li>
      </ul>

      <h2>Практические рекомендации</h2>
      <p>На основе нашего опыта работы с 50+ российскими брендами:</p>
      <ol>
        <li>Начните с FBM для тестирования рынка</li>
        <li>Переходите на FBA при достижении 50+ заказов в день</li>
        <li>Используйте гибридную модель для оптимизации затрат</li>
        <li>Всегда имейте резервный план на случай проблем с Amazon</li>
      </ol>

      <h2>Заключение</h2>
      <p>Выбор между FBA и FBM зависит от вашей бизнес-модели, бюджета и амбиций. Главное — начать и постоянно оптимизировать.</p>
    `
  },
  'delivery-cost-reduction-case': {
    id: 3,
    title: "Снижение стоимости доставки на 40%: кейс Helyot с брендом косметики",
    excerpt: "Как мы помогли бренду сократить логистические расходы и ускорить доставку по Европе",
    date: "10 декабря 2024",
    readTime: "7 мин",
    category: "Кейсы",
    content: `
      <h2>Клиент: Растущий бренд органической косметики</h2>
      <p>Наш клиент — российский бренд органической косметики, который вышел на европейский рынок и столкнулся с высокими логистическими затратами.</p>

      <h2>Исходная ситуация</h2>
      <ul>
        <li>Стоимость доставки: 8-12€ за посылку</li>
        <li>Время доставки: 7-14 дней</li>
        <li>Уровень повреждений: 3.2%</li>
        <li>Стоимость возвратов: 15% от выручки</li>
      </ul>

      <h2>Проведенный анализ</h2>
      <p>Мы проанализировали всю цепочку поставок и выявили ключевые проблемы:</p>
      <ul>
        <li>Неоптимальная упаковка (слишком большая для товаров)</li>
        <li>Нерациональные маршруты доставки</li>
        <li>Отсутствие консолидации грузов</li>
        <li>Высокая стоимость последней мили</li>
      </ul>

      <h2>Реализованные решения</h2>

      <h3>1. Оптимизация упаковки</h3>
      <p>Разработали адаптивную упаковку, которая:</p>
      <ul>
        <li>Уменьшила объем на 40%</li>
        <li>Снизила вес на 25%</li>
        <li>Обеспечила лучшую защиту товара</li>
      </ul>

      <h3>2. Консолидация грузов</h3>
      <p>Внедрили систему консолидации:</p>
      <ul>
        <li>Объединение заказов для одного региона</li>
        <li>Оптимизация загрузки транспорта</li>
        <li>Снижение стоимости за счет объема</li>
      </ul>

      <h3>3. Выбор оптимальных перевозчиков</h3>
      <p>Проанализировали 15 перевозчиков и выбрали:</p>
      <ul>
        <li>DHL для срочных доставок</li>
        <li>DPD для стандартных заказов</li>
        <li>Локальных перевозчиков для удаленных регионов</li>
      </ul>

      <h2>Достигнутые результаты</h2>
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin: 20px 0;">
        <div style="background-color: var(--green-50); padding: 20px; border-radius: 8px; text-align: center;">
          <div style="font-size: 24px; font-weight: bold; color: var(--accent-color);">40%</div>
          <div>Снижение стоимости доставки</div>
        </div>
        <div style="background-color: var(--green-50); padding: 20px; border-radius: 8px; text-align: center;">
          <div style="font-size: 24px; font-weight: bold; color: var(--accent-color);">55%</div>
          <div>Ускорение доставки</div>
        </div>
        <div style="background-color: var(--green-50); padding: 20px; border-radius: 8px; text-align: center;">
          <div style="font-size: 24px; font-weight: bold; color: var(--accent-color);">0.8%</div>
          <div>Уровень повреждений</div>
        </div>
        <div style="background-color: var(--green-50); padding: 20px; border-radius: 8px; text-align: center;">
          <div style="font-size: 24px; font-weight: bold; color: var(--accent-color);">4.8/5</div>
          <div>Рейтинг клиентов</div>
        </div>
      </div>

      <h2>Отзыв клиента</h2>
      <div style="background-color: var(--green-25); padding: 30px; border-radius: 12px; border-left: 4px solid var(--accent-color); margin: 20px 0;">
        <p style="font-style: italic; margin-bottom: 15px;">"Благодаря Helyot мы не только сократили логистические расходы, но и улучшили клиентский опыт. Наши покупатели в Европе теперь получают заказы быстрее, а мы экономим значительные средства."</p>
        <p style="font-weight: 600;">— Основатель бренда органической косметики</p>
      </div>

      <h2>Ключевые выводы</h2>
      <ul>
        <li>Оптимизация упаковки — самый быстрый способ снизить затраты</li>
        <li>Консолидация грузов эффективна при объеме от 100 заказов в день</li>
        <li>Правильный выбор перевозчиков критически важен для разных регионов</li>
        <li>Постоянный мониторинг и оптимизация — залог успеха</li>
      </ul>

      <h2>Как мы можем помочь вашему бизнесу</h2>
      <p>Если вы хотите повторить подобные результаты, мы готовы провести бесплатный аудит вашей логистики и предложить конкретные решения.</p>
    `
  }
}

export default function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const post = blogPosts[slug as keyof typeof blogPosts]

  if (!post) {
    return (
      <div style={{padding: '100px 20px', textAlign: 'center'}}>
        <h1>Статья не найдена</h1>
        <p>Запрошенная статья не существует.</p>
        <a href="/blog" style={{color: 'var(--accent-color)'}}>Вернуться в блог</a>
      </div>
    )
  }

  return (
    <div className="fade-in">
      {/* Навигация */}
      <header style={{
        backgroundColor: 'var(--background)',
        padding: '16px 0',
        borderBottom: '1px solid var(--border)',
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
              color: 'var(--primary-dark)',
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
                color: 'var(--text-dark)',
                fontWeight: '500',
                fontSize: '14px',
                textDecoration: 'none'
              }}>Главная</a>
              <a href="/services" style={{
                color: 'var(--text-dark)',
                fontWeight: '500',
                fontSize: '14px',
                textDecoration: 'none'
              }}>Услуги</a>
              <a href="/industries" style={{
                color: 'var(--text-dark)',
                fontWeight: '500',
                fontSize: '14px',
                textDecoration: 'none'
              }}>Отрасли</a>
              <a href="/blog" style={{
                color: 'var(--accent-color)',
                fontWeight: '500',
                fontSize: '14px',
                textDecoration: 'none'
              }}>Блог</a>
              <a href="/contact" style={{
                color: 'var(--text-dark)',
                fontWeight: '500',
                fontSize: '14px',
                textDecoration: 'none'
              }}>Контакты</a>
            </nav>

            <a href="/contact" className="btn btn-primary">
              Получить расчет
            </a>
          </div>
        </div>
      </header>

      {/* Основной контент статьи */}
      <main style={{padding: '40px 0', backgroundColor: 'white'}}>
        <div className="container">
          <div style={{maxWidth: '800px', margin: '0 auto'}}>
            
            {/* Хлебные крошки */}
            <nav style={{marginBottom: '30px', fontSize: '14px', color: 'var(--text-light)'}}>
              <a href="/" style={{color: 'var(--accent-color)'}}>Главная</a> / 
              <a href="/blog" style={{color: 'var(--accent-color)', margin: '0 5px'}}> Блог</a> / 
              <span style={{color: 'var(--text-dark)'}}> {post.title}</span>
            </nav>

            {/* Заголовок статьи */}
            <header style={{marginBottom: '40px'}}>
              <div style={{marginBottom: '20px'}}>
                <span style={{
                  backgroundColor: 'var(--green-50)',
                  color: 'var(--accent-color)',
                  padding: '6px 16px',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: '600'
                }}>
                  {post.category}
                </span>
              </div>
              <h1 style={{
                fontSize: '36px',
                fontWeight: '700',
                marginBottom: '20px',
                lineHeight: '1.2',
                color: 'var(--text-dark)'
              }}>
                {post.title}
              </h1>
              <div style={{
                display: 'flex',
                gap: '20px',
                color: 'var(--text-light)',
                fontSize: '14px',
                alignItems: 'center'
              }}>
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime} чтения</span>
              </div>
            </header>

            {/* Изображение статьи */}
            <div style={{
              height: '400px',
              backgroundColor: 'var(--green-50)',
              borderRadius: '12px',
              marginBottom: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-color)',
              fontSize: '64px',
              border: '2px dashed var(--accent-light)'
            }}>
              {post.id === 1 ? '🚀' : post.id === 2 ? '📦' : '💰'}
            </div>

            {/* Содержание статьи */}
            <article 
              style={{
                fontSize: '18px',
                lineHeight: '1.7',
                color: 'var(--text-dark)'
              }}
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Призыв к действию после статьи */}
            <div style={{
              backgroundColor: 'var(--green-50)',
              padding: '40px',
              borderRadius: '12px',
              marginTop: '50px',
              textAlign: 'center',
              border: '1px solid var(--accent-light)'
            }}>
              <h3 style={{
                fontSize: '24px',
                fontWeight: '700',
                marginBottom: '16px',
                color: 'var(--text-dark)'
              }}>
                Нужна помощь с оптимизацией логистики?
              </h3>
              <p style={{
                color: 'var(--text-light)',
                marginBottom: '24px',
                fontSize: '16px'
              }}>
                Наши эксперты проведут бесплатный аудит и предложат решения для вашего бизнеса
              </p>
              <a href="/contact" className="btn btn-primary" style={{
                padding: '14px 40px',
                fontSize: '16px'
              }}>
                Получить консультацию
              </a>
            </div>

            {/* Навигация между статьями */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '50px',
              paddingTop: '30px',
              borderTop: '1px solid var(--border)'
            }}>
              <div>
                <span style={{fontSize: '14px', color: 'var(--text-light)'}}>Предыдущая статья</span>
                <br />
                <a href="/blog/amazon-fba-fbm-europe" style={{
                  color: 'var(--accent-color)',
                  fontWeight: '600',
                  textDecoration: 'none'
                }}>
                  Amazon FBA vs FBM в Европе
                </a>
              </div>
              <div style={{textAlign: 'right'}}>
                <span style={{fontSize: '14px', color: 'var(--text-light)'}}>Следующая статья</span>
                <br />
                <a href="/blog/delivery-cost-reduction-case" style={{
                  color: 'var(--accent-color)',
                  fontWeight: '600',
                  textDecoration: 'none'
                }}>
                  Снижение стоимости доставки на 40%
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Подвал */}
      <footer style={{
        backgroundColor: 'var(--primary-dark)',
        color: 'white',
        padding: '60px 0 40px',
        marginTop: '50px'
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
                color: '#a0aec0',
                lineHeight: '1.6',
                fontSize: '14px'
              }}>
                Комплексные логистические решения для выхода и масштабирования в Европе
              </p>
            </div>
            
            <div>
              <h4 style={{
                fontWeight: '600',
                marginBottom: '16px',
                fontSize: '16px'
              }}>
                Услуги
              </h4>
              <div style={{
                color: '#a0aec0',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '14px'
              }}>
                <a href="/services" style={{color: '#a0aec0', textDecoration: 'none'}}>Фулфилмент</a>
                <a href="/services" style={{color: '#a0aec0', textDecoration: 'none'}}>Складирование</a>
                <a href="/services" style={{color: '#a0aec0', textDecoration: 'none'}}>Amazon Compliance</a>
              </div>
            </div>

            <div>
              <h4 style={{
                fontWeight: '600',
                marginBottom: '16px',
                fontSize: '16px'
              }}>
                Компания
              </h4>
              <div style={{
                color: '#a0aec0',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '14px'
              }}>
                <a href="/about" style={{color: '#a0aec0', textDecoration: 'none'}}>О нас</a>
                <a href="/blog" style={{color: '#a0aec0', textDecoration: 'none'}}>Блог</a>
                <a href="/contact" style={{color: '#a0aec0', textDecoration: 'none'}}>Контакты</a>
              </div>
            </div>

            <div>
              <h4 style={{
                fontWeight: '600',
                marginBottom: '16px',
                fontSize: '16px'
              }}>
                Контакты
              </h4>
              <div style={{
                color: '#a0aec0',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '14px'
              }}>
                <p>📞 +7 (999) 999-99-99</p>
                <p>✉️ info@helyot.com</p>
                <p>🏢 Москва, ул. Логистическая, д. 123</p>
              </div>
            </div>
          </div>
          
          <div style={{
            borderTop: '1px solid #2d3748',
            paddingTop: '32px',
            textAlign: 'center',
            color: '#a0aec0',
            fontSize: '14px'
          }}>
            <p>© 2024 Helyot. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}