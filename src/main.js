import '@fontsource-variable/fraunces'
import '@fontsource-variable/manrope'
import './style.css'
import * as data from './data.js'
import { icon } from './icons.js'
import { googleForm, sendToGoogleForm } from './google-form.js'

const EMAIL = 'panchasakthi@protonmail.com'
const $ = (selector) => document.querySelector(selector)
const fill = (selector, list, template) => { $(selector).innerHTML = list.map(template).join('') }

fill('#objectives', data.objectives, (text) => `<li>${text}</li>`)
fill('#solutions', data.solutions, ([problem, answer]) =>
  `<article class="card solution reveal"><p class="problem">${problem}</p><p class="answer">${answer}</p></article>`)
fill('#beneficiaries', data.beneficiaries, (name) => `<li>${name}</li>`)
fill('#welfareSteps', data.welfareSteps, ([title, text]) =>
  `<li class="reveal"><h3>${title}</h3><p>${text}</p></li>`)
fill('#processSteps', data.process, ([title, text]) =>
  `<li class="card reveal"><h3>${title}</h3><p>${text}</p></li>`)
fill('#safety', data.safety, ([name, title, text]) =>
  `<article class="card reveal">${icon(name)}<h3>${title}</h3><p>${text}</p></article>`)
fill('#phases', data.phases, ([phase, title, text]) =>
  `<li class="reveal"><span>${phase}</span><h3>${title}</h3><p>${text}</p></li>`)
fill('#sdgs', data.sdgs, ([n, name]) => `<li><b>SDG ${n}</b> ${name}</li>`)
fill('#contactList', [
  ['phone', '+91 80560 12557', 'tel:+918056012557'],
  ['mail', EMAIL, `mailto:${EMAIL}`],
  ['pin', 'Chennai, Tamil Nadu, India'],
], ([name, label, href]) =>
  `<li>${icon(name)}${href ? `<a href="${href}">${label}</a>` : `<span>${label}</span>`}</li>`)

// Accessible tabs: click or arrow keys.
function tabs(list, panel, items, label, render) {
  list.innerHTML = items.map((item, i) =>
    `<button type="button" role="tab" id="${list.id}-${i}" aria-controls="${panel.id}">${label(item)}</button>`).join('')
  const buttons = [...list.children]
  const select = (index) => {
    buttons.forEach((button, i) => {
      button.setAttribute('aria-selected', i === index)
      button.tabIndex = i === index ? 0 : -1
    })
    panel.setAttribute('aria-labelledby', buttons[index].id)
    render(items[index], panel)
  }
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => select(i))
    button.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
      if (!step) return
      const next = (i + step + buttons.length) % buttons.length
      select(next)
      buttons[next].focus()
    })
  })
  select(0)
}

tabs($('#powerTabs'), $('#powerPanel'), data.powers,
  (p) => `<span class="petal c-${p.key}">${icon(p.icon)}</span><span>${p.name}</span>`,
  (p, panel) => {
    panel.className = `power-panel c-${p.key}`
    panel.innerHTML = `<div><h3>${p.title}</h3><p>${p.text}</p></div>
      <ul>${p.items.map(([t, d]) => `<li><strong>${t}</strong><span>${d}</span></li>`).join('')}</ul>`
  })

tabs($('#featureTabs'), $('#featurePanel'), Object.entries(data.features),
  ([name]) => name,
  ([, list], panel) => {
    panel.innerHTML = list.map(([name, title, text]) =>
      `<article class="feature">${icon(name)}<h3>${title}</h3><p>${text}</p></article>`).join('')
  })

// Mobile menu
const burger = $('#burger')
const menu = $('#menu')
const setMenu = (open) => {
  menu.classList.toggle('open', open)
  burger.setAttribute('aria-expanded', open)
}
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')))
menu.addEventListener('click', (event) => event.target.closest('a') && setMenu(false))
document.addEventListener('keydown', (event) => event.key === 'Escape' && setMenu(false))

// Larger text, remembered when storage is available
const textButton = $('#textSize')
const setLarge = (large) => {
  document.documentElement.classList.toggle('large-text', large)
  textButton.setAttribute('aria-pressed', large)
}
try { setLarge(localStorage.getItem('largeText') === '1') } catch {}
textButton.addEventListener('click', () => {
  const large = !document.documentElement.classList.contains('large-text')
  setLarge(large)
  try { localStorage.setItem('largeText', large ? '1' : '0') } catch {}
})

// Buttons that pre-select the enquiry type
const form = $('#form')
document.querySelectorAll('[data-interest]').forEach((link) =>
  link.addEventListener('click', () => { form.elements.interest.value = link.dataset.interest }))

// Sends to the Google Form set in .env, or else opens an email draft.
const submit = form.querySelector('[type="submit"]')
const status = $('#formStatus')
form.addEventListener('submit', async (event) => {
  event.preventDefault()
  const values = Object.fromEntries(new FormData(form))
  const { name, email, phone, interest } = values

  if (!googleForm) {
    const subject = encodeURIComponent(`${interest} - ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    status.textContent = `Your email app should open with your details ready. Press send there. If nothing opens, write to ${EMAIL}.`
    return
  }

  submit.disabled = true
  status.textContent = 'Sending...'
  try {
    await sendToGoogleForm(values)
    form.reset()
    status.textContent = 'Thank you. Your details have been submitted. If it is urgent, please call +91 80560 12557.'
  } catch {
    status.textContent = 'Could not send. Please check your connection and try again, or call +91 80560 12557.'
  } finally {
    submit.disabled = false
  }
})

// Highlight the current section in the menu
const links = [...menu.querySelectorAll('a')]
const spy = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach((e) =>
    links.forEach((a) => a.classList.toggle('active', a.hash === `#${e.target.id}`)))
}, { rootMargin: '-45% 0px -50% 0px' })
document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s))

// Gentle reveal on scroll
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return
    e.target.classList.add('in')
    reveal.unobserve(e.target)
  }), { threshold: 0.15 })
  document.querySelectorAll('.reveal').forEach((el) => {
    el.classList.add('pending')
    reveal.observe(el)
  })
}

$('#year').textContent = new Date().getFullYear()
