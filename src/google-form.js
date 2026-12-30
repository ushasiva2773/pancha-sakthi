// Sends the website's own contact form into a Google Form.
// VITE_GOOGLE_FORM_URL is a "pre-filled link" whose answers are the words
// NAME, PHONE, INTEREST and MESSAGE, which tells us the ID of each question.
const FIELDS = ['name', 'phone', 'interest', 'message']

function parse(text) {
  try {
    const url = new URL(text)
    const path = url.pathname.match(/^(\/forms\/.+\/)viewform$/)
    if (url.protocol !== 'https:' || url.hostname !== 'docs.google.com' || !path) return null
    const ids = {}
    for (const [key, answer] of url.searchParams) {
      const field = answer.trim().toLowerCase()
      if (key.startsWith('entry.') && FIELDS.includes(field)) ids[field] = key
    }
    if (!FIELDS.every((field) => ids[field])) return null
    return { action: `${url.origin}${path[1]}formResponse`, ids }
  } catch {
    return null
  }
}

const value = (import.meta.env.VITE_GOOGLE_FORM_URL || '').trim()
export const googleForm = parse(value)

if (value && !googleForm) {
  console.warn('VITE_GOOGLE_FORM_URL is not a pre-filled link with NAME, PHONE, INTEREST and MESSAGE. Using email instead.')
}

// Google does not let other sites read its reply, so this only fails
// when the request cannot be sent at all.
export function sendToGoogleForm(values) {
  const body = new URLSearchParams()
  FIELDS.forEach((field) => body.set(googleForm.ids[field], values[field]))
  return fetch(googleForm.action, { method: 'POST', mode: 'no-cors', body })
}
