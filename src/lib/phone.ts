// Phone numbers must be in international format so we can reach guests on
// WhatsApp: start with + (or 00), then 8–15 digits. Spaces, dashes, dots and
// brackets are allowed. Shared by every form and the /api/enquiry route.

export const PHONE_COUNTRY_CODE_ERROR = 'Please include your country code, e.g. +995 555 12 34 56.'

export function hasCountryCode(raw: string): boolean {
  const v = raw.trim()
  if (!/^(\+|00)/.test(v)) return false
  if (/[^\d\s\-().+]/.test(v)) return false
  if (v.lastIndexOf('+') > 0) return false
  const digits = v.replace(/^00/, '').replace(/\D/g, '')
  return digits.length >= 8 && digits.length <= 15
}
