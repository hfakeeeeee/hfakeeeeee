import { mountCode } from './editor.js'
import { animateContent } from './motion.js'
import { sideProjects, companyProjects } from './projects.js'
const $ = (id) => document.getElementById(id)
const root = document.documentElement
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>'
const dialog = document.querySelector('dialog')
const image = (p) =>
  `<img loading="lazy" src="./art/${p.image}.${p.upcoming ? "svg" : "webp"}" alt="${p.alt}">`
const links = (
  p,
) => p.upcoming ? '<span class="coming">Coming soon</span>' : `<a target="_blank" rel="noopener noreferrer" href="${p.demo || `https://hfakeeeeee.github.io/${p.repo}/`}">Live demo ${arrow}</a>
 <a target="_blank" rel="noopener noreferrer" href="https://github.com/hfakeeeeee/${p.repo}">Source ${arrow}</a>`

function openProject(p, preview) {
  dialog.querySelector('article').innerHTML = `${image(p)}
    <div class="body"><h2 id="title">${p.name}</h2>
    <p>${p.story}</p><p>${p.feature}</p>${p.stack ? `<strong>${p.stack}</strong>` : ""}
    <div class="links">${links(p)}</div></div>`
  dialog.showModal()
  dialog.scrollTop = 0
  const shot = dialog.querySelector('img')
  shot.width = 1440
  shot.height = 900
  shot.style.height = 'auto'
  if (!reduced.matches && !root.classList.contains('paused')) {
    const from = preview.getBoundingClientRect()
    const to = dialog.getBoundingClientRect()
    const x = from.left + from.width / 2 - to.left - to.width / 2
    const y = from.top + from.height / 2 - to.top - to.height / 2
    dialog.animate(
      [
        {
          transform: 'translate(' + x + 'px,' + y + 'px) scale(.6)',
          opacity: 0,
        },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 470, easing: 'cubic-bezier(.2,.8,.2,1)' },
    )
  }
}
dialog.querySelector('.close').onclick = () => dialog.close()
dialog.onclick = (event) => {
  if (event.target === dialog) dialog.close()
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
if (companyProjects.length) {
  $('professional').hidden = false
  document.querySelector('a[href="#professional"]').hidden = false
  for (const entry of companyProjects) {
    const section = document.createElement('article')
    for (const [tag, text] of [
      ['h3', entry.title],
      ['strong', entry.role],
      ['p', entry.description],
      ['p', entry.contribution],
    ]) {
      if (!text) continue
      const element = document.createElement(tag)
      element.textContent = text
      section.append(element)
    }
    $('cases').append(section)
  }
}

for (const [index, project] of sideProjects.entries()) {
  const card = document.createElement('article')
  card.className = 'project'

  card.innerHTML = `<button class="preview" aria-label="View ${project.name}">
    <div class="frame">${image(project)}</div><span>${arrow}</span></button>
    <h3><small aria-hidden="true">/${String(index + 1).padStart(2, '0')}</small>${project.name}</h3><p>${project.summary}</p>
    <div class="links"><button class="details">Read more</button>${links(project)}</div>`
  $('gallery').append(card)
  const preview = card.querySelector('.preview')
  preview.onclick = card.querySelector('.details').onclick = () =>
    openProject(project, preview)
  preview.onpointermove = (event) => {
    if (
      reduced.matches ||
      root.classList.contains('paused') ||
      event.pointerType !== 'mouse'
    )
      return
    const rect = preview.getBoundingClientRect()
    preview.style.setProperty('--light-x', event.clientX - rect.x + 'px')
    preview.style.setProperty('--light-y', event.clientY - rect.y + 'px')
    preview.style.setProperty(
      '--ry',
      ((event.clientX - rect.left) / rect.width - 0.5) * 22 + 'deg',
    )
    preview.style.setProperty(
      '--rx',
      (0.5 - (event.clientY - rect.top) / rect.height) * 22 + 'deg',
    )
  }
  preview.onpointerleave = () => {
    preview.style.removeProperty('--rx')
    preview.style.removeProperty('--ry')
  }
}
const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Ho_Chi_Minh',
  hour: '2-digit',
  minute: '2-digit',
})
function tick() {
  document.querySelector('time').textContent = clock.format(new Date())
}
tick()
setInterval(tick, 10000)

function label(button, text) {
  button.title = text
  button.setAttribute('aria-label', text)
}
$('theme').onclick = () => {
  const night = root.classList.toggle('night')
  $('theme')
    .querySelector('use')
    .setAttribute('href', night ? '#sun' : '#moon')
  label($('theme'), night ? 'Use light theme' : 'Use dark theme')
}
function motion(paused) {
  root.classList.toggle('paused', paused)
  label($('motion'), paused ? 'Resume motion' : 'Pause motion')
}
motion(reduced.matches)
$('motion').onclick = () => motion(!root.classList.contains('paused'))
reduced.onchange = (event) => motion(event.matches)

mountCode($('model'))
animateContent()
