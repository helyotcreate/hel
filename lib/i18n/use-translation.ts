'use client'

import { useParams } from 'next/navigation'
import { translations } from './translations'

export function useTranslation() {
  const params = useParams()
  const lang = params.lang as string
  
  // Получаем словарь для языка или русский по умолчанию
  const translationDict = translations[lang as keyof typeof translations] || translations.ru
  
  const t = (key: string) => {
    // Простой поиск по плоской структуре
    if (translationDict[key]) {
      return translationDict[key]
    }
    
    // Если ключ не найден, показываем ключ и предупреждение
    console.warn(`Translation key not found: ${key} for language: ${lang}`)
    return key
  }
  
  return { t, lang }
}