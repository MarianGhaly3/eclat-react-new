// Form state for the checkout: values, which fields show an error, and the validate helpers.
import { useState } from 'react'
import { formatCardNumber, formatExpiry, onlyDigits } from '../../utils/format'
import { EMPTY_FORM, RULES } from './validation'

// Fields that are re-formatted while the shopper types
const FORMATTERS = { card: formatCardNumber, exp: formatExpiry, cvc: (v) => onlyDigits(v, 4) }

export default function useCheckoutForm() {
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({}) // { fieldName: true }

  const setError = (name, value) => setErrors((current) => ({ ...current, [name]: !RULES[name](value) }))

  /** Typing: format the value, and re-check it if it was already showing an error. */
  const change = (name, rawValue) => {
    const value = FORMATTERS[name] ? FORMATTERS[name](rawValue) : rawValue
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) setError(name, value)
  }

  /** Leaving a field: check it if it has text (or already had an error). */
  const blur = (name) => {
    if (RULES[name] && (values[name] || errors[name])) setError(name, values[name])
  }

  /** Submit: check everything. Returns the names of the invalid fields. */
  const validateAll = () => {
    const invalid = Object.keys(RULES).filter((name) => !RULES[name](values[name]))
    setErrors(Object.fromEntries(invalid.map((name) => [name, true])))
    return invalid
  }

  return { values, errors, change, blur, validateAll }
}
