// Checkout form rules. Each rule gets the field value and returns true when it is fine.
const digitsOf = (value) => value.replace(/\D/g, '')

const isFutureExpiry = (value) => {
  const match = value.match(/^(\d{2}) \/ (\d{2})$/)
  if (!match) return false
  const month = Number(match[1])
  const year = 2000 + Number(match[2])
  const now = new Date()
  return month >= 1 && month <= 12 && (year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1))
}

export const RULES = {
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
  phone: (v) => !v || digitsOf(v).length >= 7,       // optional
  first: (v) => v.trim().length > 0,
  last: (v) => v.trim().length > 0,
  addr: (v) => v.trim().length > 3,
  city: (v) => v.trim().length > 0,
  zip: (v) => v.trim().length >= 3,
  card: (v) => digitsOf(v).length >= 13 && digitsOf(v).length <= 19,
  cname: (v) => v.trim().length > 1,
  exp: isFutureExpiry,
  cvc: (v) => /^\d{3,4}$/.test(v),
}

export const EMPTY_FORM = {
  email: '', phone: '', first: '', last: '', addr: '', apt: '', city: '', zip: '',
  country: 'United States', card: '', cname: '', exp: '', cvc: '',
}
