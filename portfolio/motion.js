import { mountArtwork } from './artwork.js'

const root = document.documentElement
const paused = () => root.classList.contains('paused')
const symbols = '01#%{}+;=<>_'
const select = (selector) => document.querySelectorAll(selector)

// Preserve text order, punctuation, spaces and explicit line breaks.
function split(title) {
  title.setAttribute(
    'aria-label',
    title.innerText
      .replace(/^\/\d+/, '')
      .replace(/\n/g, ' ')
      .trim(),
  )
  let i = 0
  for (const node of [...title.childNodes]) {
    if (node.nodeType !== Node.TEXT_NODE) continue
    const parts = node.data.split(/(\s+)/).map((word) => {
      if (!word.trim()) return word
      const unit = document.createElement('span')
      unit.className = 'word'
      unit.setAttribute('aria-hidden', 'true')
      for (const char of word) {
        const glyph = document.createElement('span')
        glyph.className = 'glyph'
        glyph.textContent = char
        glyph.dataset.symbol = symbols[i % symbols.length]
        glyph.style.setProperty('--beat', Math.min(i++, 26) * 24 + 'ms')
        unit.append(glyph)
      }
      return unit
    })
    node.replaceWith(...parts)
  }
}

function typeMotion() {
  const titles = select('main h2,footer h2,.project h3,.stack h3,#cases h3')
  for (const title of titles) {
    split(title)
    // A quick rolling wave on hover, separate from the entrance.
    title.addEventListener('pointerenter', (e) => {
      if (
        paused() ||
        e.pointerType !== 'mouse' ||
        !title.classList.contains('played')
      )
        return
      title.querySelectorAll('.glyph').forEach((letter, i) => {
        letter.animate(
          [
            { transform: 'translateY(0)' },
            {
              transform: 'translateY(-.2em) rotate(5deg)',
              color: 'var(--blue)',
              offset: 0.4,
            },
            { transform: 'translateY(0)' },
          ],
          { duration: 395, delay: i * 19 },
        )
      })
    })
  }
  // Short groups let the copy arrive like lines of a terminal without moving
  // its final line breaks or changing the accessible text.
  for (const p of select('.bio p,.sectionHead p,.project p')) {
    const pieces = p.innerText.trim().split(/\s+/)
    p.replaceChildren()
    pieces.forEach((word, i) => {
      const token = document.createElement('span')
      token.textContent = word
      token.style.setProperty('--step', Math.floor(i / 3) * 48 + 'ms')
      p.append(token, ' ')
    })
  }

  const entrances = select(
    'main h2,footer h2,.stack h3, .project h3,#cases h3,.bio p,.project p,.sectionHead p,.stack dl,.signal, .preview,footer .inline,footer .orbit, .project .links',
  )
  // Replay only after an element has completely left the viewport. Keeping
  // the visible layout as the default prevents content hiding on load.
  const play = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting && !paused()) target.classList.add('played')
      }
    },
    { rootMargin: '0px 0px -3% 0px' },
  )
  const reset = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (!entry.isIntersecting) entry.target.classList.remove('played')
    },
    { rootMargin: '80px' },
  )
  for (const el of entrances) {
    play.observe(el)
    reset.observe(el)
  }
}

function scrollMotion() {
  const progress = document.querySelector('.progress')
  const home = document.querySelector('#home')
  const work = document.querySelector('#work')
  let pending = false
  function update() {
    pending = false
    const h = innerHeight
    progress.style.transform =
      'scaleX(' +
      Math.min(1, scrollY / Math.max(1, root.scrollHeight - h)) +
      ')'
    const distance = paused() ? 0 : Math.min(1, scrollY / home.offsetHeight)
    home.style.setProperty('--depart', distance)
    const y = work.getBoundingClientRect().top
    const strength = paused() ? 0 : Math.max(0, Math.min(1, y / h - 0.4))
    work.style.setProperty('--offset', strength * 16 + 'vw')
  }
  function queue() {
    if (pending) return
    pending = true
    requestAnimationFrame(update)
  }
  addEventListener('scroll', queue, { passive: true })
  addEventListener('resize', queue)
  new MutationObserver(() => {
    if (paused()) {
      for (const el of select('.played')) el.classList.remove('played')
      for (const anim of document.getAnimations())
        if (!anim.animationName) anim.finish()
    }
    queue()
  }).observe(root, { attributeFilter: ['class'] })
  update()
}

export function animateContent() {
  typeMotion()
  scrollMotion()
  mountArtwork()
}
