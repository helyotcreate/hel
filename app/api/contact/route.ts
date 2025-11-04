import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, company, message } = body

    // Здесь будет интеграция с email-сервисом (SendGrid, Mailgun и т.д.)
    // Пока просто возвращаем успешный ответ
    
    console.log('Получена заявка:', {
      name,
      email, 
      phone,
      company,
      message,
      timestamp: new Date().toISOString()
    })

    return NextResponse.json(
      { success: true, message: 'Заявка успешно отправлена' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Ошибка при обработке формы:', error)
    return NextResponse.json(
      { success: false, message: 'Ошибка при отправке формы' },
      { status: 500 }
    )
  }
}