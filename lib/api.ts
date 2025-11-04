import { ContactFormData, ApiResponse, ContactRequest } from '@/types'

// Базовый URL для API (в development это localhost:3000)
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || ''

// Общая функция для отправки запросов
async function fetchAPI<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}/api${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('API request failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

// Конкретные функции для разных endpoints

// Отправка контактной формы
export async function submitContactForm(formData: ContactFormData): Promise<ApiResponse> {
  const requestData: ContactRequest = {
    name: formData.name,
    email: formData.email,
    phone: formData.phone || '',
    company: formData.company || '',
    message: formData.message,
    serviceType: formData.serviceType || 'general',
  }

  return fetchAPI('/contact', {
    method: 'POST',
    body: JSON.stringify(requestData),
  })
}

// Подписка на рассылку
export async function subscribeToNewsletter(email: string): Promise<ApiResponse> {
  return fetchAPI('/newsletter', {
    method: 'POST',
    body: JSON.stringify({ email, source: 'website' }),
  })
}

// Получение списка услуг (заглушка - потом заменим на реальный API)
export async function getServices() {
  // Пока возвращаем mock данные
  return {
    success: true,
    data: [
      {
        id: '1',
        title: 'Фулфилмент',
        description: 'Полный цикл обработки заказов',
        icon: '📦',
        features: ['Сборка за 24 часа', 'Интеграция с маркетплейсами'],
        price: 'от $0.50/единица',
        slug: 'fulfillment'
      },
      // ... другие услуги
    ]
  }
}