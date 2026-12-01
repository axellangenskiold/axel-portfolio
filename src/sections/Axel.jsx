import { useEffect, useState } from 'react'
import { AppHead, GitHubButton, PhoneVideo, Reveal, StoreButton, useInView } from '../ui.jsx'
import { links, media } from '../data.js'

/* ---------- CrackedVPN ---------- */

// Illustrative session, based on the commands documented in the README.
const SCRIPT = [
  { cmd: 'cracked setcountry local', out: ['✔ template set: local'] },
  {
    cmd: 'cracked start',
    out: ['→ generating ephemeral WireGuard keypair…', '→ writing config from template', '→ routing tunnel through Tor', '✔ tunnel up · session detached from terminal'],
  },
  { cmd: 'cracked status', out: ['interface   wg0 · up', 'direct IP   hidden', 'tor exit    ✔ connected'] },
  { cmd: 'cracked end', out: ['✔ tunnel torn down · keys discarded'] },
]

function Terminal() {
  const [ref, inView] = useInView()
  const [lines, setLines] = useState([])
  const [typing, setTyping] = useState('')

  useEffect(() => {
    if (!inView) return
    let cancelled = false
    const wait = (ms) => new Promise((r) => setTimeout(r, ms))
    ;(async () => {
      while (!cancelled) {
        setLines([])
        for (const step of SCRIPT) {
          for (let i = 1; i <= step.cmd.length && !cancelled; i++) {
            setTyping(step.cmd.slice(0, i))
            await wait(45)
          }
          await wait(250)
          setTyping('')
          setLines((l) => [...l, { kind: 'cmd', text: step.cmd }])
          for (const o of step.out) {
            if (cancelled) return
            await wait(320)
            setLines((l) => [...l, { kind: 'out', text: o }])
          }
          await wait(700)
        }
        await wait(2200)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [inView])

  return (
    <div className="terminal" ref={ref}>
      <div className="term-bar">
        <i /><i /><i />
        <span>zsh · cracked</span>
      </div>
      <pre aria-label="Example CrackedVPN terminal session">
        {lines.map((l, i) =>
          l.kind === 'cmd' ? (
            <div key={i}><span className="prompt">$</span> {l.text}</div>
          ) : (
            <div key={i} className={l.text.startsWith('✔') ? 'ok' : 'dim'}>{l.text}</div>
          )
        )}
        <div><span className="prompt">$</span> {typing}<span className="caret" /></div>
      </pre>
    </div>
  )
}

export default function Axel() {
  return (
    <section id="mine" className="section">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="section-num">01</span>
          <h2>My projects</h2>
        </Reveal>
        <div className="duo">
          <Reveal as="article" className="card card-privacy">
            <div className="card-row">
              <div>
                <AppHead icon={media('privacyllm-icon.png')} name="PrivacyLLM" kicker="iOS · On-device AI" />
                <p className="card-lead">A private AI assistant that runs entirely on your iPhone. Nothing goes to the cloud.</p>
                <div className="actions">
                  <StoreButton href={links.privacyllm} />
                  <GitHubButton href={links.privacyllmRepo} label="Source" />
                </div>
              </div>
              <PhoneVideo src={media('privacyllm-preview.mp4')} poster={media('privacyllm-1.webp')} label="PrivacyLLM app preview video" />
            </div>
          </Reveal>

          <Reveal as="article" className="card card-vpn" delay={120}>
            <div className="card-head">
              <span className="card-glyph" aria-hidden="true">🛡️</span>
              <div>
                <span className="kicker">CLI · Networking</span>
                <h3>CrackedVPN</h3>
              </div>
            </div>
            <p className="card-lead">A one-command WireGuard + Tor launcher with fresh keys on every start.</p>
            <Terminal />
            <div className="actions">
              <GitHubButton href={links.crackedvpnRepo} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
