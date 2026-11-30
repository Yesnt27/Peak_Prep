import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import stepCircle from '../../assets/first-aid/step-circle.svg'
import checkGreen from '../../assets/icons/check-green.svg'
import { dragScroll } from './Module.jsx'
import './Takeaways.css'

/**
 * Key takeaways: redesign options (branch claude/takeaways-rework, not on the working prototype).
 * Each option reuses a pattern the app already has, instead of a bullet list in a white card:
 *   ?v=steps      numbered rows, like Legal side → "Steps to take"   (default)
 *   ?v=cards      swipe cards, like "Trail Etiquette 101"
 *   ?v=checklist  tick-off rows, like the sign-up / packing check rows
 */
export default function Takeaways({ lesson }) {
  const [params] = useSearchParams()
  const items = lesson.result?.takeaways ?? []
  if (!items.length) return null
  const v = params.get('v')
  if (v === 'cards') return <Cards items={items} lesson={lesson} />
  if (v === 'checklist') return <Checklist items={items} />
  return <Steps items={items} />
}

/* Option A: Legal side "Steps to take": section title outside the card, yellow-1 rows with a numbered circle. */
function Steps({ items }) {
  return (
    <section className="tk">
      <h2 className="fa-section-title">Key takeaways</h2>
      <ol className="tk-steps">
        {items.map((t, i) => (
          <li className="fa-step tk-step" key={t}>
            <span className="fa-step__num">
              <img src={stepCircle} alt="" />
              <span>{i + 1}</span>
            </span>
            <span className="tk-step__text">{t}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* Option B: Trail Etiquette 101 cards: swipe (or mouse-drag) one takeaway at a time, lesson icon in the yellow circle. */
function Cards({ items, lesson }) {
  const mask = { WebkitMaskImage: `url("${lesson.icon}")`, maskImage: `url("${lesson.icon}")` }
  return (
    <section className="tk">
      <h2 className="fa-section-title">Key takeaways</h2>
      <div className="fa-etiquette tk-cards" onPointerDown={dragScroll}>
        {items.map((t, i) => (
          <div className="fa-etiquette__card tk-card" key={t}>
            <span className="fa-etiquette__icon">
              <span className="fa-fire tk-card__icon" style={mask} />
            </span>
            <p className="tk-card__count">
              {i + 1} of {items.length}
            </p>
            <p className="fa-etiquette__name tk-card__text">{t}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* Option C: check rows (white → hover #e7e7e7 → ticked #d4e6b8), with the module's "n of N" count. */
function Checklist({ items }) {
  const [done, setDone] = useState([])
  const toggle = (t) => setDone(done.includes(t) ? done.filter((d) => d !== t) : [...done, t])
  return (
    <section className="tk">
      <div className="tk-head">
        <h2 className="fa-section-title">Key takeaways</h2>
        <p className="tk-head__count">
          {done.length} of {items.length}
        </p>
      </div>
      <p className="tk-sub">Tap each one once you’ve got it.</p>
      <div className="tk-checks">
        {items.map((t) => {
          const on = done.includes(t)
          return (
            <button
              type="button"
              key={t}
              className={on ? 'tk-check tk-check--on' : 'tk-check'}
              aria-pressed={on}
              onClick={() => toggle(t)}
            >
              <span className="tk-check__box">{on && <img src={checkGreen} alt="" />}</span>
              <span className="tk-check__text">{t}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
