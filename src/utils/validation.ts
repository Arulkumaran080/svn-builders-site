export type EnquiryForm = {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

export type EnquiryErrors = Partial<Record<keyof EnquiryForm, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const NAME_RE = /^[\p{L}][\p{L}\s.'-]*$/u

export function validateField(field: keyof EnquiryForm, raw: string): string | undefined {
  const value = raw.trim()
  switch (field) {
    case 'name':
      if (!value) return 'Please enter your full name.'
      if (value.length < 2) return 'Name must be at least 2 characters.'
      if (!NAME_RE.test(value)) return 'Name can only contain letters, spaces and . \' -'
      return
    case 'email':
      if (!value) return 'Please enter your email address.'
      if (!EMAIL_RE.test(value)) return 'Please enter a valid email address (e.g. name@company.com).'
      return
    case 'phone': {
      if (!value) return 'Please enter your phone number.'
      const digits = value.replace(/[\s()-]/g, '')
      if (!/^\+?\d+$/.test(digits)) return 'Phone number can only contain digits, spaces, +, - and ().'
      const local = digits.replace(/^(\+91|0091|91(?=\d{10}$)|0(?=\d{10}$))/, '')
      if (!/^\d{10,12}$/.test(local) && !/^\+\d{8,15}$/.test(digits)) return 'Please enter a valid 10-digit phone number.'
      return
    }
    case 'subject':
      if (!value) return 'Please enter a subject.'
      if (value.length < 3) return 'Subject must be at least 3 characters.'
      return
    case 'message':
      if (!value) return 'Please enter your message.'
      if (value.length < 10) return 'Message must be at least 10 characters.'
      if (value.length > 1000) return 'Message must be under 1000 characters.'
      return
  }
}

export function validateForm(form: EnquiryForm): EnquiryErrors {
  const errors: EnquiryErrors = {}
  ;(Object.keys(form) as (keyof EnquiryForm)[]).forEach((key) => {
    const err = validateField(key, form[key])
    if (err) errors[key] = err
  })
  return errors
}
