// Базовые типы для всего приложения

export interface Service {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
  price: string
  slug: string
}

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  date: string
  readTime: string
  category: string
  slug: string
  image: string
  published: boolean
}

export interface Industry {
  id: string
  name: string
  description: string
  icon: string
  slug: string
}

export interface ContactFormData {
  name: string
  email: string
  phone: string
  company: string
  message: string
  serviceType?: string
  volume?: string
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

// Типы для навигации
export interface NavItem {
  label: string
  href: string
  current?: boolean
}

export interface FooterSection {
  title: string
  links: NavItem[]
}