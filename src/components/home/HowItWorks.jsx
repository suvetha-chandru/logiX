import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { Check, Clock3, ClipboardCheck, Truck } from 'lucide-react'
import process from '../../data/process.js'
import Section from '../ui/Section.jsx'

function getStepIndex(progress) {
  return Math.min(process.length - 1, Math.floor(progress * (process.length - 1)))
}

function StepStatus({ state, stepNumber }) {
  return (
    <span className={`how-step-node is-${state}`} aria-hidden="true">
      {state === 'done' ? <Check size={15} strokeWidth={3} /> : stepNumber}
    </span>
  )
}

function MobileStep({ step, index, activeIndex, reducedMotion }) {
  const state = reducedMotion
    ? 'upcoming'
    : index < activeIndex
      ? 'done'
      : index === activeIndex
        ? 'current'
        : 'upcoming'

  return (
    <motion.li
      className={`how-mobile-step is-${state}`}
      aria-current={state === 'current' ? 'step' : undefined}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <StepStatus state={state} stepNumber={index + 1} />
      <div className="how-mobile-step-content">
        <p className="how-step-phase">{step.phase}</p>
        <h3>{step.title}</h3>
        <p>{step.description}</p>
        <dl className="how-step-meta">
          <div>
            <dt>What&apos;s captured</dt>
            <dd>{step.captured}</dd>
          </div>
          <div>
            <dt>Typical time</dt>
            <dd>{step.typicalTime}</dd>
          </div>
        </dl>
      </div>
    </motion.li>
  )
}

function DesktopStep({ step, index, activeIndex }) {
  const state = index < activeIndex
    ? 'done'
    : index === activeIndex
      ? 'current'
      : 'upcoming'

  return (
    <li
      className={`how-desktop-step is-${state}`}
      style={{ left: `${(index / (process.length - 1)) * 100}%` }}
      aria-current={state === 'current' ? 'step' : undefined}
    >
      <motion.span
        className={`how-step-node is-${state}`}
        animate={{ scale: state === 'current' ? 1.12 : 1 }}
        transition={{ duration: 0.2 }}
        aria-hidden="true"
      >
        {state === 'done' ? <Check size={15} strokeWidth={3} /> : index + 1}
      </motion.span>
      <span className="how-desktop-step-title">{step.title}</span>
      <span className="how-desktop-step-status">
        {state === 'current' ? 'Current step' : step.phase}
      </span>
      <span className="how-step-accessible-detail">
        {step.description} What&apos;s captured: {step.captured}. Typical time: {step.typicalTime}.
      </span>
    </li>
  )
}

function DesktopDetails({ step, reducedMotion }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.article
        className="how-detail-card"
        key={step.id}
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
        transition={{ duration: reducedMotion ? 0 : 0.22 }}
        aria-live="polite"
      >
        <div className="how-detail-copy">
          <p className="how-step-phase">{step.phase}</p>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </div>
        <div className="how-detail-meta">
          <p className="how-typical-time">
            <Clock3 size={18} aria-hidden="true" />
            <span><span>Typical time</span><strong>{step.typicalTime}</strong></span>
          </p>
          <div className="how-captured">
            <ClipboardCheck size={19} aria-hidden="true" />
            <div>
              <span>What&apos;s captured</span>
              <strong>{step.captured}</strong>
            </div>
          </div>
        </div>
      </motion.article>
    </AnimatePresence>
  )
}

function HowItWorks() {
  const desktopTrackRef = useRef(null)
  const mobileListRef = useRef(null)
  const [isWide, setIsWide] = useState(() => window.innerWidth >= 900)
  const [activeDesktopStep, setActiveDesktopStep] = useState(0)
  const [activeMobileStep, setActiveMobileStep] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const reducedMotion = shouldReduceMotion === true
  const scrollStage = isWide && !reducedMotion
  const { scrollYProgress: sectionProgress } = useScroll({
    target: desktopTrackRef,
    offset: ['start start', 'end end'],
  })
  const { scrollYProgress: listProgress } = useScroll({
    target: mobileListRef,
    offset: ['start end', 'end start'],
  })
  const routeScale = useTransform(sectionProgress, [0, 1], [0, 1])
  const truckPosition = useTransform(sectionProgress, [0, 1], ['4%', '96%'])
  const mobileLineScale = useTransform(listProgress, [0, 1], [0, 1])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 900px)')
    const updateViewport = (event) => setIsWide(event.matches)
    setIsWide(mediaQuery.matches)
    mediaQuery.addEventListener('change', updateViewport)
    return () => mediaQuery.removeEventListener('change', updateViewport)
  }, [])

  useMotionValueEvent(sectionProgress, 'change', (latest) => {
    setActiveDesktopStep(getStepIndex(latest))
  })

  useMotionValueEvent(listProgress, 'change', (latest) => {
    setActiveMobileStep(getStepIndex(latest))
  })

  useEffect(() => {
    setActiveDesktopStep(getStepIndex(sectionProgress.get()))
    setActiveMobileStep(getStepIndex(listProgress.get()))
  }, [sectionProgress, listProgress])

  const activeStep = process[activeDesktopStep]

  return (
    <Section
      id="how"
      tone="light"
      eyebrow="How it works"
      title="From booking to proof of delivery"
      subtitle="Track every hand-off across the first mile, middle mile and last mile."
      className={`how-section${scrollStage ? ' how-section-scroll' : ' how-section-static'}`}
    >
      <div className="how-mobile-wrap">
        <div className="how-mobile-progress" aria-hidden="true">
          <span className="how-mobile-progress-track" />
          <motion.span
            className="how-mobile-progress-fill"
            style={{ scaleY: reducedMotion ? 0 : mobileLineScale }}
          />
        </div>
        <ol className="how-mobile-list" ref={mobileListRef} aria-label="Delivery process">
          {process.map((step, index) => (
            <MobileStep
              key={step.id}
              step={step}
              index={index}
              activeIndex={activeMobileStep}
              reducedMotion={reducedMotion}
            />
          ))}
        </ol>
      </div>

      <div className="how-scroll-track">
        <span
          className="how-scroll-progress-target"
          ref={desktopTrackRef}
          aria-hidden="true"
        />
        <div className="how-desktop-stage">
          <div className="how-phase-labels" aria-hidden="true">
            <span>First mile</span>
            <span>Middle mile</span>
            <span>Last mile</span>
          </div>
          <div className="how-route">
            <div className="how-route-track">
              <span className="how-route-base" aria-hidden="true" />
              <motion.span
                className="how-route-fill"
                style={{ scaleX: routeScale }}
                aria-hidden="true"
              />
              <motion.span
                className="how-route-truck"
                style={{ left: truckPosition }}
                aria-hidden="true"
              >
                <Truck size={30} strokeWidth={2.2} />
              </motion.span>
              <ol className="how-desktop-steps" aria-label="Delivery process">
                {process.map((step, index) => (
                  <DesktopStep
                    key={step.id}
                    step={step}
                    index={index}
                    activeIndex={activeDesktopStep}
                  />
                ))}
              </ol>
            </div>
          </div>
          <DesktopDetails step={activeStep} reducedMotion={reducedMotion} />
        </div>
      </div>
    </Section>
  )
}

export default HowItWorks
