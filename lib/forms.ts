import { ContactFormValues, ValidationRule, ValidationSchema } from '@/types/forms'

// Валидация email
export function validateEmail(email: string): string | null {
  if (!email) return 'Email обязателен'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Введите корректный email'
  }
  return null
}

// Валидация телефона
export function validatePhone(phone: string): string | null {
  if (!phone) return null // телефон не обязателен
  if (!/^[\d\s\-\+\(\)]+$/.test(phone)) {
    return 'Введите корректный номер телефона'
  }
  return null
}

// Валидация имени
export function validateName(name: string): string | null {
  if (!name) return 'Имя обязательно'
  if (name.length < 2) return 'Имя должно быть не короче 2 символов'
  if (name.length > 50) return 'Имя должно быть не длиннее 50 символов'
  return null
}

// Общая функция валидации формы
export function validateForm(values: ContactFormValues, schema: ValidationSchema): Record<string, string> {
  const errors: Record<string, string> = {}

  for (const [field, rules] of Object.entries(schema)) {
    const value = values[field as keyof ContactFormValues]
    
    if (rules.required && !value) {
      errors[field] = 'Это поле обязательно'
      continue
    }

    if (rules.minLength && value && value.length < rules.minLength) {
      errors[field] = `Минимальная длина: ${rules.minLength} символов`
      continue
    }

    if (rules.maxLength && value && value.length > rules.maxLength) {
      errors[field] = `Максимальная длина: ${rules.maxLength} символов`
      continue
    }

    if (rules.pattern && value && !rules.pattern.test(value)) {
      errors[field] = 'Неверный формат'
      continue
    }

    if (rules.custom && value) {
      const customError = rules.custom(value)
      if (customError) {
        errors[field] = customError
      }
    }
  }

  return errors
}

// Схема валидации для контактной формы
export const contactFormSchema: ValidationSchema = {
  name: {
    required: true,
    minLength: 2,
    maxLength: 50,
  },
  email: {
    required: true,
    custom: validateEmail,
  },
  phone: {
    custom: validatePhone,
  },
  message: {
    required: true,
    minLength: 10,
    maxLength: 1000,
  },
}