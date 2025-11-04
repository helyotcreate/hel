// Типы для форм и валидации

export interface ContactFormValues {
  name: string
  email: string
  phone: string
  company: string
  message: string
  serviceType: string
  volume: string
}

export interface NewsletterFormValues {
  email: string
}

export interface QuoteFormValues {
  name: string
  email: string
  company: string
  serviceType: string
  volume: string
  origin: string
  destination: string
  description: string
}

// Валидационные схемы
export interface ValidationRule {
  required?: boolean
  minLength?: number
  maxLength?: number
  pattern?: RegExp
  custom?: (value: any) => string | null
}

export interface ValidationSchema {
  [key: string]: ValidationRule
}