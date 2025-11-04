'use client'

import { useEffect } from 'react'

export default function FAQClient() {
  useEffect(() => {
    // Функция для обработки кликов по FAQ
    const handleFAQClick = (event: Event) => {
      const target = event.target as HTMLElement
      const faqItem = target.closest('.faq-item') as HTMLElement
      
      if (faqItem) {
        // Закрываем все открытые FAQ
        document.querySelectorAll('.faq-item').forEach(item => {
          if (item !== faqItem) {
            item.classList.remove('active')
          }
        })
        
        // Переключаем текущий FAQ
        faqItem.classList.toggle('active')
      }
    }

    // Добавляем обработчики событий
    const faqItems = document.querySelectorAll('.faq-question')
    faqItems.forEach(item => {
      item.addEventListener('click', handleFAQClick)
    })

    // Очистка при размонтировании
    return () => {
      faqItems.forEach(item => {
        item.removeEventListener('click', handleFAQClick)
      })
    }
  }, [])

  return null
}