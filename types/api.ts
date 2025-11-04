// Типы для API endpoints

export interface ContactRequest {
  name: string
  email: string
  phone?: string
  company?: string
  message: string
  serviceType?: string
}

export interface ContactResponse {
  success: boolean
  message: string
  id?: string
}

export interface NewsletterSubscription {
  email: string
  source: string
}

export interface NewsletterResponse {
  success: boolean
  message: string
}

// Типы для CMS (будем использовать позже)
export interface SanityDocument {
  _id: string
  _type: string
  _createdAt: string
  _updatedAt: string
  _rev: string
}

export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
}