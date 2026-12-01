import { useEffect, useMemo, useState } from 'react'
import { AppHead, LinkButton, Reveal, StoreButton, useInView } from '../ui.jsx'
import { links, media } from '../data.js'

/* ---------- SwingMatch ---------- */

// Hand angle through a golf swing: address → top of backswing → impact → finish.
const SWING_KEYS = [
  [0, 0.1],
  [0.38, -2.5],
  [0.62, 0.05],
  [0.86, 2.55],
  [1, 2.55],
]

function swingAngle(t) {
  for (let i = 0; i < SWING_KEYS.length - 1; i++) {
    const [t0, a0] = SWING_KEYS[i]
    const [t1, a1] = SWING_KEYS[i + 1]
    if (t <= t1) {
      const k = (t - t0) / (t1 - t0)
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2
      return a0 + (a1 - a0) * e
    }
  }
  return SWING_KEYS.at(-1)[1]
}

function Skeleton({ angle, color, offset = 0 }) {
  const cx = 100 + offset
  const sy = 62
  const turn = Math.sin(angle) * 6
  const lShoulder = [cx - 15 + turn, sy]
  const rShoulder = [cx + 15 + turn, sy]
  const mid = [cx + turn, sy + 4]
  const hand = [mid[0] + Math.sin(angle) * 48, mid[1] + Math.cos(angle) * 48]
  const club = [mid[0] + Math.sin(angle) * 104, mid[1] + Math.cos(angle) * 104]
  const elbowL = [(lShoulder[0] + hand[0]) / 2 - 3, (lShoulder[1] + hand[1]) / 2 + 2]
  const elbowR = [(rShoulder[0] + hand[0]) / 2 + 3, (rShoulder[1] + hand[1]) / 2 + 2]
  const hipL = [cx - 12, 120]
  const hipR = [cx + 12, 120]
  const kneeL = [cx - 18, 155]
  const kneeR = [cx + 18, 155]
  const footL = [cx - 22, 192]
  const footR = [cx + 22, 192]
  const bones = [
    [lShoulder, rShoulder], [lShoulder, hipL], [rShoulder, hipR], [hipL, hipR],
    [lShoulder, elbowL], [elbowL, hand], [rShoulder, elbowR], [elbowR, hand],
    [hipL, kneeL], [kneeL, footL], [hipR, kneeR], [kneeR, footR],
  ]
  const joints = [lShoulder, rShoulder, elbowL, elbowR, hand, hipL, hipR, kneeL, kneeR, footL, footR]
  return (
    <g stroke={color} fill={color}>
      <line x1={hand[0]} y1={hand[1]} x2={club[0]} y2={club[1]} strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
      {bones.map(([a, b], i) => (
        <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeWidth="4" strokeLinecap="round" />
      ))}
      <circle cx={cx + turn * 0.5} cy={40} r="11" fill="none" strokeWidth="4" />
      {joints.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="4.2" stroke="none" />
      ))}
    </g>
  )
}

function SwingDemo() {
  const [ref, inView] = useInView()
  const [t, setT] = useState(0)
  const [score, setScore] = useState(0)
  useEffect(() => {
    if (!inView) return
    let raf
    const start = performance.now()
    const loop = (now) => {
      const p = ((now - start) / 2800) % 1
      setT(p)
      setScore(Math.min(87, Math.round(((now - start) / 2200) * 87)))
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [inView])

  const you = swingAngle(t)
  const pro = swingAngle(Math.min(1, t * 1.04))
  return (
    <div className="swing-demo" ref={ref}>
      <div className="swing-stage">
        <svg viewBox="0 0 200 210" role="img" aria-label="Animated pose skeletons comparing two golf swings">
          <line x1="20" y1="196" x2="180" y2="196" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="4 6" />
          <Skeleton angle={pro} color="#c6f432" />
          <g opacity="0.85">
            <Skeleton angle={you * 0.94} color="#ffffff" offset={1.5} />
          </g>
        </svg>
      </div>
      <div className="swing-score">
        <div className="ring" style={{ '--p': score }}>
          <b>{score}%</b>
          <small>match</small>
        </div>
      </div>
    </div>
  )
}

function SwingMatch() {
  return (
    <Reveal as="article" className="card card-swing">
      <div className="card-head">
        <span className="card-glyph" aria-hidden="true">⛳</span>
        <div>
          <span className="kicker">Web · Computer vision</span>
          <h3>SwingMatch</h3>
        </div>
      </div>
      <p className="card-lead">Film your golf swing and see which PGA Tour pro you swing like.</p>
      <SwingDemo />
      <div className="actions">
        <LinkButton href={links.swingmatch}>Try it</LinkButton>
      </div>
    </Reveal>
  )
}

/* ---------- Find the Fraud! ---------- */

// The Fraud rotates each round: Ella, Gustaf, Axel, Noah.
const FRAUD_ROUNDS = [
  {
    q: 'What would you bring to a desert island?',
    f: 'Name something you would find in a kitchen.',
    answers: ['A knife', 'Sunscreen', 'A frying pan', 'My phone charger'],
  },
  {
    q: 'What is the best pizza topping?',
    f: 'Name a food you would eat for breakfast.',
    answers: ['Pepperoni', 'Eggs', 'Pineapple', 'Mushrooms'],
  },
  {
    q: 'Which celebrity would you swap lives with?',
    f: 'Name a famous athlete.',
    answers: ['Zlatan', 'Taylor Swift', 'Rihanna', 'Ryan Gosling'],
  },
  {
    q: 'Where would you go on your dream vacation?',
    f: 'Name a city with a famous bridge.',
    answers: ['Bali', 'Tokyo', 'Iceland', 'San Francisco'],
  },
]
const PLAYERS = ['Axel', 'Gustaf', 'Ella', 'Noah']

function FraudDemo() {
  const [round, setRound] = useState(0)
  const [revealed, setRevealed] = useState([])
  const fraud = useMemo(() => (round * 7 + 2) % PLAYERS.length, [round])
  const r = FRAUD_ROUNDS[round % FRAUD_ROUNDS.length]

  const flip = (i) => setRevealed((v) => (v.includes(i) ? v.filter((x) => x !== i) : [...v, i]))
  const next = () => {
    setRevealed([])
    setRound((n) => n + 1)
  }
  const foundFraud = revealed.includes(fraud)

  return (
    <>
      <p className="card-lead"><b>Question:</b> {r.q}</p>
      <div className="fraud-demo">
        <div className="fraud-cards">
          {PLAYERS.map((p, i) => {
            const isOpen = revealed.includes(i)
            const isFraud = i === fraud
            return (
              <button
                key={p + round}
                className={`fraud-card ${isOpen ? 'open' : ''} ${isFraud ? 'is-fraud' : ''}`}
                onClick={() => flip(i)}
                aria-label={`Flip ${p}'s card`}
              >
                <span className="face front">
                  <small>{p} said</small>
                  <b>“{r.answers[i]}”</b>
                </span>
                <span className="face back">
                  {isFraud ? (
                    <>
                      <em>{p} is the</em>
                      <strong>FRAUD</strong>
                    </>
                  ) : (
                    <>
                      <em>{p} is</em>
                      <strong className="ok">not the Fraud</strong>
                    </>
                  )}
                  <small>{isFraud ? r.f : r.q}</small>
                </span>
              </button>
            )
          })}
        </div>
        <div className="fraud-foot">
          <span>{foundFraud ? `${PLAYERS[fraud]} was the Fraud!` : 'Who is bluffing? Tap to flip.'}</span>
          <button className="chip-btn" onClick={next}>New round ↻</button>
        </div>
      </div>
    </>
  )
}

function FindTheFraud() {
  return (
    <Reveal as="article" className="card card-fraud" delay={80}>
      <AppHead icon={media('fraud-icon.png')} name="Find the Fraud!" kicker="iOS · Party game" />
      <FraudDemo />
      <div className="actions">
        <StoreButton href={links.fraud} />
      </div>
    </Reveal>
  )
}

/* ---------- Guess My Wrapped ---------- */

const WRAPPED_ROUNDS = [
  { song: 'Midnight Static', artist: 'The Neon Hours', year: 2023, rank: '#1', owner: 'Clara', hue: 280 },
  { song: 'Paper Planes Home', artist: 'Juniper Lane', year: 2021, rank: '#3', owner: 'Eric', hue: 200 },
  { song: 'Gold Rush Summer', artist: 'Halo Kid', year: 2022, rank: '#1', owner: 'Anna', hue: 30 },
  { song: 'Slow Burn Disco', artist: 'Velvet Moth', year: 2024, rank: '#1', owner: 'Bob', hue: 330 },
]
const FRIENDS = ['Eric', 'Alice', 'Clara', 'Bob', 'Samantha', 'Anna']

function WrappedDemo() {
  const [i, setI] = useState(0)
  const [pick, setPick] = useState(null)
  const r = WRAPPED_ROUNDS[i % WRAPPED_ROUNDS.length]
  const correct = pick === r.owner

  return (
    <div className="wrapped-demo">
      <div className="wrapped-card" style={{ '--h': r.hue }}>
        <div className="cover" aria-hidden="true">
          <div className="eq">
            {Array.from({ length: 12 }).map((_, k) => (
              <i key={k} style={{ animationDelay: `${(k * 137) % 900}ms` }} />
            ))}
          </div>
        </div>
        <div className="meta">
          <small>{r.year} · someone's {r.rank} most played</small>
          <b>{r.song}</b>
          <span>{r.artist}</span>
        </div>
      </div>
      <div className="wrapped-grid">
        {FRIENDS.map((f) => {
          const state = pick && (f === r.owner ? 'right' : f === pick ? 'wrong' : '')
          return (
            <button key={f} className={`friend ${state || ''}`} disabled={!!pick} onClick={() => setPick(f)}>
              {f}
            </button>
          )
        })}
      </div>
      <div className="wrapped-foot" aria-live="polite">
        {pick ? (
          <>
            <span>{correct ? '🎉 Nailed it!' : `Nope, it was ${r.owner}'s.`}</span>
            <button
              className="chip-btn"
              onClick={() => {
                setPick(null)
                setI((n) => n + 1)
              }}
            >
              Next song →
            </button>
          </>
        ) : (
          <span>Whose is it?</span>
        )}
      </div>
    </div>
  )
}

function GuessMyWrapped() {
  return (
    <Reveal as="article" className="card card-wrapped" delay={160}>
      <AppHead icon={media('wrapped-icon.png')} name="Guess My Wrapped" kicker="iOS · Music game" />
      <p className="card-lead">Guess whose Wrapped a song came from.</p>
      <WrappedDemo />
      <div className="actions">
        <StoreButton href={links.wrapped} />
      </div>
    </Reveal>
  )
}

export default function Shared() {
  return (
    <section id="shared" className="section section-shared">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="section-num">02</span>
          <h2>Collaborations</h2>
          <p>
            Built together with <a href={links.gustaf} target="_blank" rel="noreferrer">Gustaf Jensen</a>.
          </p>
        </Reveal>
        <div className="grid-3">
          <SwingMatch />
          <FindTheFraud />
          <GuessMyWrapped />
        </div>
      </div>
    </section>
  )
}
