const paused = () => document.documentElement.classList.contains('paused')
const svg = (body) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`

export function mountCode(stage) {
  stage.classList.add('editor')
  const terminal = svg('<path d="m4 6 6 6-6 6m9 0h7"/>')
  const play = svg('<path fill="currentColor" d="M6 4v16l13-8Z"/>')
  const database = svg(
    '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0"/>',
  )
  const globe = svg('<use href="#globe"/>')
  stage.innerHTML = `
 <div class="desktop">
 <svg viewBox="0 0 600 500" class="bus" aria-hidden="true">
  <path d="M95 399H39V176H200M282 178V43H507V98M409 196H574V404H475"/>
  <path d="M95 399H39V176H200M282 178V43H507V98M409 196H574V404H475"/>
 </svg>
 <div class="ide pane">
   <div class="bar"><i></i><i></i><i></i><span>hfake / src</span></div>
   <div class="files"><button><b>TS</b> profile.ts</button><button><b>TS</b> stack.ts</button>
    <button class="run">${play} Run</button>
   </div>
   <div class="source"></div>
 </div>
 <div class="api pane">${globe} <b>API</b></div>
 <div class="db pane">${database}<b>DB</b></div>
 <div class="terminal pane">
  <div class="bar">${terminal} Terminal <i></i></div>
  <div class="output" aria-live="polite"></div>
 </div>
 </div>`
  const profile = {
    name: 'HFake',
    role: 'Software Engineer',
    location: 'Vietnam',
    focus: ['Web development', 'AI agents'],
  }
  const stack = {
    frontend: ['React', 'Vue'],
    backend: ['Node.js', 'Java', 'Python'],
    data: ['PostgreSQL', 'Firestore'],
  }
  const examples = [
    {
      key: 'profile',
      value: profile,
      format: 'name, profile.role',
      run: () => profile.name + ' ' + profile.role,
    },
    {
      key: 'stack',
      value: stack,
      format: 'backend.join(" / ")',
      run: () => stack.backend.join(' / '),
    },
  ]
  const buttons = [...stage.querySelectorAll('.files button')]
  const source = stage.querySelector('.source'),
    output = stage.querySelector('.output')
  let selected = 0
  function load(i) {
    selected = i
    buttons
      .slice(0, 2)
      .forEach((b, n) => b.setAttribute('aria-pressed', n === i))
    const { key, value, format } = examples[i]
    const rows = [`<em>const</em> <b>${key}</b> = {`]
    for (const [name, v] of Object.entries(value)) {
      if (Array.isArray(v)) {
        rows.push(
          `  ${name}: [<s>${v.map((a) => "'" + a + "'").join(', ')}</s>],`,
        )
      } else rows.push(`  ${name}: <s>'${v}'</s>,`)
    }
    rows.push('}', '', `console.<b>log</b>(${key}.${format})`)
    source.innerHTML = rows
      .map(
        (line, n) =>
          `<div style="--n:${n}"><small>${n + 1}</small>${line}</div>`,
      )
      .join('')
    output.innerHTML = `<div><b>~/hfake</b> $ npx tsx ${key}.ts</div><span>Ready to run</span>`
  }
  function run() {
    const result = examples[selected].run()
    output.querySelector('span').textContent = result
    const row = output.querySelector('span')
    row.className = 'result'
    if (paused()) return
    row.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], {
      easing: 'steps(26)',
      duration: 580,
    })
    stage.querySelectorAll('.api,.db').forEach((el, i) =>
      el.animate([{ scale: 1 }, { scale: 1.12 }, { scale: 1 }], {
        duration: 400,
        delay: i * 220,
      }),
    )
  }
  buttons[0].onclick = () => load(0)
  buttons[1].onclick = () => load(1)
  buttons[2].onclick = run
  load(0)
  run()
  const desktop = stage.querySelector('.desktop')
  stage.onpointermove = (e) => {
    if (paused() || e.pointerType !== 'mouse') return
    const r = stage.getBoundingClientRect()
    desktop.style.setProperty(
      '--tilt',
      ((e.clientX - r.left) / r.width - 0.5) * 14 + 'deg',
    )
    desktop.style.setProperty(
      '--pitch',
      (0.5 - (e.clientY - r.top) / r.height) * 10 + 'deg',
    )
  }
  stage.onpointerleave = () => desktop.removeAttribute('style')
}
