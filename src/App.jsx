import { useEffect, useRef } from 'react'
import { Agentation } from 'agentation'

export default function App() {
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true

    // Load GSAP
    const loadScript = (src) => new Promise((resolve) => {
      const s = document.createElement('script')
      s.src = src
      s.onload = resolve
      document.head.appendChild(s)
    })

    loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js')
      .then(() => loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js'))
      .then(() => {
        // Initialize all the prototype logic
        initPrototype()
      })
  }, [])

  return (
    <>
      <style>{styles}</style>

      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-logo">Chatterbox — Test Multivariante</div>
          <div className="nav-tabs">
            <button className="nav-tab active" data-variant="a">A — Control</button>
            <button className="nav-tab" data-variant="b">B — Dark</button>
            <button className="nav-tab" data-variant="c">C — Waveform</button>
            <button className="nav-tab" data-variant="d">D — Banner CTA</button>
          </div>
        </div>
      </nav>

      <div className="variant-label">Variante activa<strong id="variantName">A — Variante de Control</strong></div>

      <div className="article-wrapper">
        <div className="article-meta">España · Política</div>
        <h1 className="article-title">La CNMV se preocupa tras una respuesta del presidente de la DGS sobre las inversiones</h1>
        <p className="article-subtitle">El regulador advierte de que la situación podría derivar en riesgos sistémicos si no se toman medidas preventivas</p>
        <div className="article-byline">
          <div className="byline-avatar"></div>
          <div>
            <div className="byline-name">Redacción El Confidencial</div>
            <div className="byline-date">31 marzo 2026 · 6 min lectura</div>
          </div>
        </div>

        {/* VARIANTE A */}
        <div className="component-slot visible" data-variant="a" id="slot-a">
          <div className="player-a" id="player-a">
            <div className="play-btn" id="btn-a">
              <div className="pulse-ring" style={{color:'#1a1a1a'}}></div>
              <svg width="14" height="14" viewBox="0 0 16 16" className="ico-play"><polygon points="5,2 14,8 5,14"/></svg>
              <svg width="14" height="14" viewBox="0 0 16 16" className="ico-pause" style={{display:'none'}}><rect x="3" y="2" width="3.5" height="12" rx="1"/><rect x="9.5" y="2" width="3.5" height="12" rx="1"/></svg>
            </div>
            <div className="player-info">
              <span className="player-label">Escuchar resumen</span>
              <span className="player-sep">|</span>
              <span className="player-duration">4 min</span>
            </div>
            <div className="progress-row-a">
              <span className="ptime" id="time-a">0:00</span>
              <div className="ptrack"><div className="pfill" id="fill-a"></div></div>
              <span className="ptime">4:31</span>
              <button className="speed">1x</button>
            </div>
            <span className="ai-badge ai-badge-default">Generado por IA ✦</span>
          </div>
        </div>

        {/* VARIANTE B */}
        <div className="component-slot" data-variant="b" id="slot-b">
          <div className="player-b" id="player-b">
            <div className="play-btn" id="btn-b">
              <div className="pulse-ring" style={{color:'rgba(255,255,255,0.4)'}}></div>
              <svg width="14" height="14" viewBox="0 0 16 16" className="ico-play"><polygon points="5,2 14,8 5,14"/></svg>
              <svg width="14" height="14" viewBox="0 0 16 16" className="ico-pause" style={{display:'none'}}><rect x="3" y="2" width="3.5" height="12" rx="1"/><rect x="9.5" y="2" width="3.5" height="12" rx="1"/></svg>
            </div>
            <div className="player-info">
              <span className="player-label">Escuchar resumen</span>
              <span className="player-sep">|</span>
              <span className="player-duration">4 min</span>
            </div>
            <div className="progress-row-b">
              <span className="ptime" id="time-b">0:00</span>
              <div className="ptrack"><div className="pfill" id="fill-b"></div></div>
              <span className="ptime">4:31</span>
              <button className="speed">1x</button>
            </div>
            <span className="ai-badge ai-badge-default">Generado por IA ✦</span>
          </div>
        </div>

        {/* VARIANTE C */}
        <div className="component-slot" data-variant="c" id="slot-c">
          <div className="player-c" id="player-c">
            <div className="player-c-sep"></div>
            <div className="player-c-top">
              <div className="play-btn" id="btn-c">
                <div className="pulse-ring" style={{color:'#1a1a1a'}}></div>
                <svg width="10" height="10" viewBox="0 0 16 16" className="ico-play"><polygon points="5,2 14,8 5,14"/></svg>
                <svg width="10" height="10" viewBox="0 0 16 16" className="ico-pause" style={{display:'none'}}><rect x="3" y="2" width="3.5" height="12" rx="1"/><rect x="9.5" y="2" width="3.5" height="12" rx="1"/></svg>
              </div>
              <div className="player-info">
                <span className="player-label">Escuchar resumen</span>
                <span className="player-sep">|</span>
                <span className="player-duration">4 min</span>
              </div>
              <div className="playing-info">
                <div className="playing-label">Reproduciendo <span id="c-playing-time">0:00 | 4:32</span></div>
              </div>
              <span className="ai-badge">Generado por IA ✦</span>
            </div>
            <div className="waveform-container" id="waveform-c"></div>
            <div className="player-c-sep"></div>
          </div>
        </div>

        {/* VARIANTE D */}
        <div className="component-slot" data-variant="d" id="slot-d">
          <div className="player-d" id="player-d">
            <div className="play-btn" id="btn-d">
              <div className="pulse-ring" style={{color:'#1a1a1a'}}></div>
              <svg width="16" height="16" viewBox="0 0 16 16" className="ico-play"><polygon points="5,2 14,8 5,14"/></svg>
              <svg width="16" height="16" viewBox="0 0 16 16" className="ico-pause" style={{display:'none'}}><rect x="3" y="2" width="3.5" height="12" rx="1"/><rect x="9.5" y="2" width="3.5" height="12" rx="1"/></svg>
            </div>
            <div className="player-info-d">
              <div className="player-headline">Ahorra tiempo con los puntos clave de esta noticia</div>
              <div className="player-sub">Escucha el resumen — 4 min</div>
            </div>
            <div className="progress-row-d">
              <span className="ptime" id="time-d">0:00</span>
              <div className="ptrack"><div className="pfill" id="fill-d"></div></div>
              <span className="ptime">4:31</span>
              <button className="speed">1x</button>
            </div>
            <span className="ai-badge ai-badge-default">Generado por IA ✦</span>
          </div>
        </div>

        {/* ARTICLE BODY */}
        <div className="article-body">
          <p>Lo empezaremos a describir como un problema que afecta a la estructura misma del mercado financiero español. La Comisión Nacional del Mercado de Valores ha emitido un comunicado en el que expresa su preocupación por las declaraciones realizadas por el presidente de la Dirección General de Seguros durante la sesión parlamentaria del pasado martes.</p>
          <p>Sin embargo, fuentes cercanas al regulador señalan que los datos internos muestran una tendencia preocupante: el volumen de inversiones en productos no regulados ha crecido un 340% en los últimos dieciocho meses, concentrándose especialmente en el segmento de inversores minoristas con perfiles de riesgo bajo.</p>
          <div className="article-img"></div>
          <p>"Obviamente me identifico con los valores tradicionales de la regulación prudencial", afirma uno de los consejeros de la CNMV que prefiere mantener el anonimato. "Pero sobre todo no me identifico con la idea de que el mercado se autorregula en estos segmentos donde la asimetría de información es tan pronunciada".</p>
          <p>El informe preliminar, al que ha tenido acceso El Confidencial, detalla cómo los mecanismos de supervisión actuales resultan insuficientes para detectar patrones de comercialización agresiva en productos estructurados que se distribuyen a través de plataformas digitales no supervisadas directamente por el organismo regulador.</p>
          <p>La situación se complica aún más cuando se considera el impacto transfronterizo de estas operaciones, ya que muchas de las plataformas operan desde jurisdicciones con marcos regulatorios menos exigentes, lo que dificulta la coordinación entre supervisores europeos.</p>
        </div>
      </div>

      {/* FLOATING BARS */}
      <div className="floating-bar float-a" id="float-a" data-variant="a">
        <button className="fb-btn" id="fb-btn-a">
          <svg viewBox="0 0 16 16" className="fb-ico-pause"><rect x="3" y="2" width="3.5" height="12" rx="1" fill="white"/><rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="white"/></svg>
          <svg viewBox="0 0 16 16" className="fb-ico-play" style={{display:'none'}}><polygon points="5,2 14,8 5,14" fill="white"/></svg>
        </button>
        <span className="fb-time" id="ft-a">1:23</span>
        <div className="fb-track"><div className="fb-fill" id="ff-a"></div></div>
        <span className="fb-total">4:31</span>
        <button className="fb-close" id="fc-a">Cerrar</button>
      </div>

      <div className="floating-bar float-b" id="float-b" data-variant="b">
        <button className="fb-btn" id="fb-btn-b">
          <svg viewBox="0 0 16 16" className="fb-ico-pause"><rect x="3" y="2" width="3.5" height="12" rx="1" fill="white"/><rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="white"/></svg>
          <svg viewBox="0 0 16 16" className="fb-ico-play" style={{display:'none'}}><polygon points="5,2 14,8 5,14" fill="white"/></svg>
        </button>
        <span className="fb-time" id="ft-b">1:23</span>
        <div className="fb-track"><div className="fb-fill" id="ff-b"></div></div>
        <span className="fb-total">4:31</span>
        <button className="fb-close" id="fc-b">Cerrar</button>
      </div>

      <div className="floating-bar float-c" id="float-c" data-variant="c">
        <button className="fb-btn" id="fb-btn-c">
          <svg viewBox="0 0 16 16" className="fb-ico-pause"><rect x="3" y="2" width="3.5" height="12" rx="1" fill="white"/><rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="white"/></svg>
          <svg viewBox="0 0 16 16" className="fb-ico-play" style={{display:'none'}}><polygon points="5,2 14,8 5,14" fill="white"/></svg>
        </button>
        <span className="fb-time" id="ft-c">1:23</span>
        <div className="float-waveform" id="float-waveform-c"></div>
        <span className="fb-total">4:31</span>
        <button className="fb-close" id="fc-c">Cerrar</button>
      </div>

      <div className="floating-bar float-d" id="float-d" data-variant="d">
        <button className="fb-btn" id="fb-btn-d">
          <svg viewBox="0 0 16 16" className="fb-ico-pause"><rect x="3" y="2" width="3.5" height="12" rx="1" fill="white"/><rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="white"/></svg>
          <svg viewBox="0 0 16 16" className="fb-ico-play" style={{display:'none'}}><polygon points="5,2 14,8 5,14" fill="white"/></svg>
        </button>
        <span className="fb-time" id="ft-d">1:23</span>
        <div className="fb-track"><div className="fb-fill" id="ff-d"></div></div>
        <span className="fb-total">4:31</span>
        <button className="fb-close" id="fc-d">Cerrar</button>
      </div>

      <Agentation />
    </>
  )
}

function initPrototype() {
  const gsap = window.gsap
  const ScrollTrigger = window.ScrollTrigger
  gsap.registerPlugin(ScrollTrigger)

  let currentVariant = 'a'
  const state = {
    a: { playing: false, progress: 0, closed: false },
    b: { playing: false, progress: 0, closed: false },
    c: { playing: false, progress: 0, closed: false },
    d: { playing: false, progress: 0, closed: false },
  }
  const variantNames = {
    a: 'A — Variante de Control',
    b: 'B — Dark Mode',
    c: 'C — Espectro de audio',
    d: 'D — Banner CTA',
  }

  function makeWaveform(el, count, maxH, minH) {
    el.innerHTML = ''
    const bars = []
    for (let i = 0; i < count; i++) {
      const b = document.createElement('div')
      b.className = 'waveform-bar'
      const n = Math.sin(i * 0.3) * 0.3 + Math.sin(i * 0.7) * 0.2 + Math.random() * 0.5
      b.style.height = Math.max(minH, Math.min(maxH, minH + n * (maxH - minH))) + 'px'
      b.style.width = '3px'
      el.appendChild(b)
      bars.push(b)
    }
    return bars
  }
  function makeFloatWave(el, count) {
    el.innerHTML = ''
    const bars = []
    for (let i = 0; i < count; i++) {
      const b = document.createElement('div')
      b.className = 'fw-bar'
      const n = Math.sin(i * 0.4) * 0.3 + Math.sin(i * 0.8) * 0.2 + Math.random() * 0.5
      b.style.height = Math.max(3, Math.min(22, 3 + n * 19)) + 'px'
      el.appendChild(b)
      bars.push(b)
    }
    return bars
  }

  const wfBars = makeWaveform(document.getElementById('waveform-c'), 100, 24, 5)
  const fwBars = makeFloatWave(document.getElementById('float-waveform-c'), 50)

  // Tabs
  document.querySelectorAll('.nav-tab').forEach(t => {
    t.addEventListener('click', () => switchVariant(t.dataset.variant))
  })

  function switchVariant(v) {
    if (state[currentVariant].playing) togglePlay(currentVariant)
    hideFloat(currentVariant)
    currentVariant = v
    state[v].closed = false
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.toggle('active', t.dataset.variant === v))
    document.querySelectorAll('.component-slot').forEach(s => s.classList.toggle('visible', s.dataset.variant === v))
    document.getElementById('variantName').textContent = variantNames[v]
    const slot = document.getElementById('slot-' + v)
    gsap.fromTo(slot, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' })
    doPulse(v)
  }

  function doPulse(v) {
    const ring = document.querySelector('#btn-' + v + ' .pulse-ring')
    if (!ring) return
    gsap.killTweensOf(ring)
    gsap.fromTo(ring, { scale: 1, opacity: 0.5 }, { scale: 1.5, opacity: 0, duration: 1.4, ease: 'power1.out', repeat: 2 })
  }
  doPulse('a')

  function togglePlay(v) {
    const s = state[v]
    s.playing = !s.playing
    const player = document.getElementById('player-' + v)
    const btn = document.getElementById('btn-' + v)
    const play = btn.querySelector('.ico-play')
    const pause = btn.querySelector('.ico-pause')
    // Update float button icons
    const fbBtn = document.getElementById('fb-btn-' + v)
    const fbPause = fbBtn?.querySelector('.fb-ico-pause')
    const fbPlay = fbBtn?.querySelector('.fb-ico-play')

    if (s.playing) {
      player.classList.add('playing')
      play.style.display = 'none'
      pause.style.display = 'block'
      if (fbPause) { fbPause.style.display = ''; fbPlay.style.display = 'none' }
      gsap.fromTo(player, { scale: 0.98 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' })
      startProgress(v)
      gsap.killTweensOf(btn.querySelector('.pulse-ring'))
    } else {
      player.classList.remove('playing')
      play.style.display = 'block'
      pause.style.display = 'none'
      if (fbPause) { fbPause.style.display = 'none'; fbPlay.style.display = '' }
      stopProgress(v)
    }
  }
  window._togglePlay = togglePlay

  // Click handlers via event delegation
  ;['a','b','c','d'].forEach(v => {
    document.getElementById('player-' + v)?.addEventListener('click', () => togglePlay(v))
  })
  ;['a','b','c','d'].forEach(v => {
    document.getElementById('fb-btn-' + v)?.addEventListener('click', (e) => { e.stopPropagation(); togglePlay(v) })
    document.getElementById('fc-' + v)?.addEventListener('click', (e) => { e.stopPropagation(); closeFloat(v) })
  })

  const timers = {}
  function startProgress(v) {
    const total = 271
    timers[v] = setInterval(() => {
      state[v].progress = Math.min(state[v].progress + (1 / total) * 100, 100)
      updateUI(v)
      if (state[v].progress >= 100) { stopProgress(v); togglePlay(v); state[v].progress = 0; updateUI(v) }
    }, 1000)
  }
  function stopProgress(v) { clearInterval(timers[v]) }

  function fmt(pct) {
    const s = Math.floor(271 * pct / 100)
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')
  }

  function updateUI(v) {
    const p = state[v].progress
    const t = fmt(p)
    if (v === 'a') { document.getElementById('fill-a').style.width = p + '%'; document.getElementById('time-a').textContent = t }
    if (v === 'b') { document.getElementById('fill-b').style.width = p + '%'; document.getElementById('time-b').textContent = t }
    if (v === 'c') {
      const n = Math.floor(wfBars.length * p / 100)
      wfBars.forEach((b, i) => { b.classList.toggle('played', i < n) })
      document.getElementById('c-playing-time').textContent = t + ' | 4:32'
      const fn = Math.floor(fwBars.length * p / 100)
      fwBars.forEach((b, i) => { b.classList.toggle('played', i < fn) })
    }
    if (v === 'd') { document.getElementById('fill-d').style.width = p + '%'; document.getElementById('time-d').textContent = t }
    const ftEl = document.getElementById('ft-' + v)
    const ffEl = document.getElementById('ff-' + v)
    if (ftEl) ftEl.textContent = t
    if (ffEl) ffEl.style.width = p + '%'
  }

  function showFloat(v) {
    const bar = document.getElementById('float-' + v)
    bar.classList.add('visible')
    gsap.to(bar, { bottom: 24, opacity: 1, duration: 0.4, ease: 'back.out(1.4)' })
  }
  function hideFloat(v) {
    const bar = document.getElementById('float-' + v)
    if (!bar) return
    gsap.to(bar, { bottom: -80, opacity: 0, duration: 0.25, ease: 'power2.in', onComplete: () => bar.classList.remove('visible') })
  }
  function closeFloat(v) { state[v].closed = true; hideFloat(v) }

  window.addEventListener('scroll', () => {
    const v = currentVariant
    if (!state[v].playing || state[v].closed) return
    const slot = document.getElementById('slot-' + v)
    const rect = slot.getBoundingClientRect()
    const off = rect.bottom < 80
    const bar = document.getElementById('float-' + v)
    const vis = bar.classList.contains('visible')
    if (off && !vis) showFloat(v)
    else if (!off && vis) hideFloat(v)
  })

  ;['a','b','c','d'].forEach(v => {
    const player = document.getElementById('player-' + v)
    const btn = document.getElementById('btn-' + v)
    player.addEventListener('mouseenter', () => { if (!state[v].playing) gsap.to(btn, { scale: 1.08, duration: 0.2, ease: 'power2.out' }) })
    player.addEventListener('mouseleave', () => { gsap.to(btn, { scale: 1, duration: 0.15 }) })
  })

  // Speed button toggle (visual only)
  const speeds = ['1x', '1.5x', '2x']
  document.querySelectorAll('.speed').forEach(btn => {
    let idx = 0
    btn.addEventListener('click', (e) => {
      e.stopPropagation()
      idx = (idx + 1) % speeds.length
      btn.textContent = speeds[idx]
      gsap.fromTo(btn, { scale: 0.9 }, { scale: 1, duration: 0.2, ease: 'back.out(3)' })
    })
  })

  setInterval(() => {
    if (currentVariant === 'c' && !state.c.playing) {
      wfBars.forEach((b, i) => {
        gsap.to(b, { scaleY: 0.5 + Math.random() * 0.7, duration: 0.5 + Math.random() * 0.3, ease: 'sine.inOut', delay: i * 0.008 })
      })
    }
  }, 2200)
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  background: #ffffff;
  color: #1a1a1a;
  -webkit-font-smoothing: antialiased;
}

.nav { position: sticky; top: 0; z-index: 100; background: #fff; border-bottom: 1px solid #e5e5e5; padding: 0 24px; }
.nav-inner { max-width: 960px; margin: 0 auto; display: flex; align-items: center; gap: 32px; height: 56px; }
.nav-logo { font-weight: 700; font-size: 14px; letter-spacing: -0.02em; white-space: nowrap; }
.nav-tabs { display: flex; gap: 4px; }
.nav-tab { padding: 8px 16px; border-radius: 999px; font-size: 13px; font-weight: 500; cursor: pointer; border: none; background: transparent; color: #666; transition: all 0.2s; }
.nav-tab:hover { background: #f5f5f5; }
.nav-tab.active { background: #1a1a1a; color: #fff; }

.article-wrapper { max-width: 662px; margin: 0 auto; padding: 40px 24px 300px; }
.article-meta { font-size: 12px; color: #999; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 12px; }
.article-title { font-size: 28px; font-weight: 700; line-height: 1.25; letter-spacing: -0.02em; margin-bottom: 16px; }
.article-subtitle { font-size: 16px; color: #555; line-height: 1.5; margin-bottom: 24px; }
.article-byline { display: flex; align-items: center; gap: 10px; margin-bottom: 24px; }
.byline-avatar { width: 36px; height: 36px; border-radius: 50%; background: #ddd; }
.byline-name { font-size: 13px; font-weight: 600; }
.byline-date { font-size: 12px; color: #999; }
.component-slot { margin-bottom: 32px; display: none; }
.component-slot.visible { display: block; }
.article-body p { font-size: 17px; line-height: 1.75; color: #333; margin-bottom: 20px; }
.article-body p:first-child::first-letter { font-size: 3.2em; float: left; line-height: 0.8; margin-right: 8px; font-weight: 700; }
.article-img { width: 100%; height: 280px; background: #e5e5e5; border-radius: 4px; margin: 24px 0; }
.variant-label { position: fixed; top: 70px; right: 24px; z-index: 100; background: #fff; border: 1px solid #e5e5e5; border-radius: 8px; padding: 12px 16px; font-size: 11px; color: #999; text-transform: uppercase; letter-spacing: 0.08em; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
.variant-label strong { display: block; font-size: 13px; color: #1a1a1a; text-transform: none; letter-spacing: -0.01em; margin-top: 4px; }

/* VARIANTE A */
.player-a { background: #fff; border-top: 0.5px solid #e2e2e2; border-bottom: 0.5px solid #e2e2e2; padding: 16px 8px; display: flex; align-items: center; gap: 16px; cursor: pointer; transition: opacity 0.2s; }
.player-a:hover { opacity: 0.85; }
.player-a .play-btn { width: 34px; height: 34px; border-radius: 50%; background: #1a1a1a; display: flex; align-items: center; justify-content: center; flex-shrink: 0; position: relative; }
.player-a .play-btn svg { fill: #fff; width: 12px; height: 12px; }
.player-a .player-info { flex: 1; display: flex; align-items: baseline; gap: 8px; }
.player-a .player-label { font-size: 16px; font-weight: 500; color: #000; }
.player-a .player-sep { font-size: 16px; color: #737373; }
.player-a .player-duration { font-size: 16px; color: #737373; }
.player-a .ai-badge { font-size: 12px; color: rgba(58,58,58,0.81); white-space: nowrap; }
.progress-row-a { display: none; align-items: center; gap: 10px; flex: 1; }
.player-a.playing .player-info { display: none; }
.player-a.playing .ai-badge-default { display: none; }
.player-a.playing .progress-row-a { display: flex; }
.ptime { font-size: 13px; font-weight: 500; color: #666; font-variant-numeric: tabular-nums; white-space: nowrap; }
.ptrack { flex: 1; height: 3px; background: #ccc; border-radius: 2px; position: relative; overflow: hidden; }
.pfill { position: absolute; left: 0; top: 0; height: 100%; border-radius: 2px; width: 0%; }
.player-a .pfill { background: #1a1a1a; }
.speed { font-size: 12px; font-weight: 600; border: 1.5px solid #ccc; border-radius: 999px; padding: 2px 8px; background: transparent; cursor: pointer; color: #666; transition: all 0.15s; }
.speed:hover { background: rgba(0,0,0,0.06); }
.player-b .speed:hover { background: rgba(255,255,255,0.15); }

/* VARIANTE B */
.player-b { background: #121212; border-radius: 8px; padding: 14px 16px; display: flex; align-items: center; gap: 12px; cursor: pointer; transition: background 0.2s; }
.player-b:hover { background: #1a1a1a; }
.player-b .play-btn { width: 34px; height: 34px; border-radius: 50%; background: #ffffff; display: flex; align-items: center; justify-content: center; flex-shrink: 0; position: relative; transition: transform 0.2s; }
.player-b:hover .play-btn { transform: scale(1.04); }
.player-b .play-btn svg { fill: #1a1a1a; width: 12px; height: 12px; }
.player-b .player-info { flex: 1; display: flex; align-items: baseline; gap: 8px; }
.player-b .player-label { font-size: 14px; font-weight: 700; color: #fff; }
.player-b .player-sep { font-size: 14px; font-weight: 700; color: #a3a3a3; }
.player-b .player-duration { font-size: 14px; font-weight: 700; color: #a3a3a3; }
.player-b .ai-badge { font-size: 12px; font-weight: 400; color: #a3a3a3; white-space: nowrap; }
.progress-row-b { display: none; align-items: center; gap: 12px; flex: 1; }
.player-b.playing .player-info { display: none; }
.player-b.playing .ai-badge-default { display: none; }
.player-b.playing .progress-row-b { display: flex; }
.player-b.playing .play-btn { background: #2a2a2a; border: 1px solid rgba(255,255,255,0.2); }
.player-b.playing .play-btn svg { fill: #fff; }
.player-b .ptime { color: #fff; font-size: 12px; font-weight: 700; }
.player-b .ptime + .ptrack + .ptime { color: #a3a3a3; font-size: 11px; }
.player-b .ptrack { background: #484f54; height: 4px; border-radius: 2px; }
.player-b .pfill { background: #fff; }
.player-b .speed { color: #fff; border: 0.5px solid #fff; font-size: 11px; font-weight: 600; padding: 0 4px; width: 29px; text-align: center; line-height: 20px; border-radius: 40px; }

/* VARIANTE C */
.player-c { background: #fff; padding: 0; cursor: pointer; }
.player-c-sep { width: 100%; height: 0.5px; background: #bfc7ce; }
.player-c-top { display: flex; align-items: center; gap: 8px; margin-top: 16px; }
.player-c .play-btn { width: 30px; height: 30px; border-radius: 50%; background: #1a1a1a; display: flex; align-items: center; justify-content: center; flex-shrink: 0; position: relative; transition: transform 0.15s, opacity 0.15s; }
.player-c .play-btn:hover { transform: scale(1.08); opacity: 0.85; }
.player-c .play-btn svg { fill: #fff; width: 10px; height: 10px; }
.player-c .player-info { flex: 1; display: flex; align-items: baseline; gap: 10px; }
.player-c .player-label { font-size: 15px; font-weight: 700; color: #121212; }
.player-c .player-sep { font-size: 15px; color: #a3a3a3; }
.player-c .player-duration { font-size: 15px; color: #a3a3a3; }
.player-c .ai-badge { font-size: 12px; color: #a3a3a3; white-space: nowrap; }
.player-c .playing-info { display: none; flex: 1; }
.player-c.playing .player-info { display: none; }
.player-c.playing .playing-info { display: block; }
.player-c .playing-label { font-size: 15px; font-weight: 700; color: #121212; display: flex; align-items: baseline; gap: 8px; }
.player-c .playing-label span { font-weight: 400; color: #a3a3a3; }
.waveform-container { display: flex; align-items: flex-end; gap: 2px; height: 24px; margin-top: 12px; margin-bottom: 16px; padding: 0 4px; flex-wrap: nowrap; }
.waveform-bar { background: #d4d4d4; border-radius: 1px; width: 3px; flex: 0 0 3px; transition: background 0.12s; transform-origin: bottom; }
.waveform-bar.played { background: #121212; }

/* VARIANTE D */
.player-d { background: #f9f9f9; border: 0.5px solid #d4d4d4; border-radius: 8px; padding: 16px; display: flex; align-items: center; gap: 12px; cursor: pointer; transition: all 0.2s; overflow: hidden; }
.player-d:hover { border-color: #bbb; }
.player-d .play-btn { width: 40px; height: 40px; border-radius: 50%; background: #1a1a1a; display: flex; align-items: center; justify-content: center; flex-shrink: 0; position: relative; }
.player-d .play-btn svg { fill: #fff; width: 12px; height: 12px; }
.player-d.playing .play-btn { background: #1a1a1a; }
.player-d.playing .play-btn svg { fill: #fff; }
.player-d .player-info-d { flex: 1; overflow: hidden; }
.player-d .player-headline { font-size: 14px; font-weight: 700; color: #121212; line-height: 1.35; margin-bottom: 4px; }
.player-d .player-sub { font-size: 12px; color: #737373; }
.player-d .ai-badge { font-size: 12px; color: #a3a3a3; white-space: nowrap; align-self: center; }
.progress-row-d { display: none; align-items: center; gap: 10px; flex: 1; }
.player-d.playing .player-info-d { display: none; }
.player-d.playing .ai-badge-default { display: none; }
.player-d.playing .progress-row-d { display: flex; }
.player-d .ptime { color: #666; }
.player-d .ptrack { background: #e5e5e5; }
.player-d .pfill { background: #1a1a1a; }
.player-d .speed { color: #666; border-color: #ccc; }

/* FLOATING BARS */
.floating-bar { position: fixed; bottom: -80px; left: 50%; transform: translateX(-50%); z-index: 200; display: flex; align-items: center; gap: 12px; padding: 10px 24px 10px 10px; border-radius: 999px; box-shadow: 0 4px 24px rgba(0,0,0,0.15); opacity: 0; pointer-events: none; white-space: nowrap; }
.floating-bar.visible { pointer-events: auto; }
.floating-bar .fb-btn { width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; cursor: pointer; border: none; }
.floating-bar .fb-btn svg { width: 12px; height: 12px; }
.floating-bar .fb-time { font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; }
.floating-bar .fb-track { flex: 1; height: 3px; border-radius: 2px; position: relative; overflow: hidden; min-width: 120px; }
.floating-bar .fb-fill { position: absolute; left: 0; top: 0; height: 100%; border-radius: 2px; width: 0%; }
.floating-bar .fb-total { font-size: 12px; font-variant-numeric: tabular-nums; }
.floating-bar .fb-close { font-size: 12px; font-weight: 500; cursor: pointer; border: none; background: transparent; padding: 4px 0; }

.float-a { background: #fff; border: 1px solid #e5e5e5; }
.float-a .fb-btn { background: #1a1a1a; transition: opacity 0.15s; }
.float-a .fb-btn:hover { opacity: 0.75; }
.float-a .fb-btn svg { fill: #fff; }
.float-a .fb-time { color: #666; }
.float-a .fb-track { background: #e5e5e5; }
.float-a .fb-fill { background: #1a1a1a; }
.float-a .fb-total { color: #999; }
.float-a .fb-close { color: #666; transition: color 0.15s; }
.float-a .fb-close:hover { color: #1a1a1a; }

.float-b { background: #1a1a1a; }
.float-b .fb-btn { background: rgba(255,255,255,0.15); transition: background 0.15s; }
.float-b .fb-btn:hover { background: rgba(255,255,255,0.3); }
.float-b .fb-btn svg { fill: #fff; }
.float-b .fb-time { color: rgba(255,255,255,0.8); }
.float-b .fb-track { background: rgba(255,255,255,0.12); cursor: pointer; transition: background 0.15s; }
.float-b .fb-track:hover { background: rgba(255,255,255,0.2); }
.float-b .fb-fill { background: #fff; }
.float-b .fb-total { color: rgba(255,255,255,0.4); }
.float-b .fb-close { color: #fff; font-weight: 600; transition: opacity 0.15s; }
.float-b .fb-close:hover { opacity: 0.7; }

.float-c { background: #fff; border: 1px solid #e5e5e5; }
.float-c .fb-btn { background: #1a1a1a; transition: opacity 0.15s; }
.float-c .fb-btn:hover { opacity: 0.75; }
.float-c .fb-btn svg { fill: #fff; }
.float-c .fb-time { color: #666; }
.float-c .fb-total { color: #999; }
.float-c .fb-close { color: #666; transition: color 0.15s; }
.float-c .fb-close:hover { color: #1a1a1a; }
.float-waveform { display: flex; align-items: center; gap: 1.5px; height: 22px; flex: 1; min-width: 100px; }
.float-waveform .fw-bar { width: 2px; background: #d9d9d9; border-radius: 1px; }
.float-waveform .fw-bar.played { background: #121212; }

.float-d { background: #fff; border: 1px solid #e5e5e5; }
.float-d .fb-btn { background: #1a1a1a; }
.float-d .fb-btn svg { fill: #fff; }
.float-d .fb-time { color: #666; }
.float-d .fb-track { background: #e5e5e5; }
.float-d .fb-fill { background: #1a1a1a; }
.float-d .fb-total { color: #999; }
.float-d .fb-close { color: #666; }

.pulse-ring { position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 50%; border: 2px solid currentColor; pointer-events: none; opacity: 0; }
`
