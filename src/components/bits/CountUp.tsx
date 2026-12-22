import { useRef } from 'react'
import { useGSAP, gsap } from '../../motion/gsap'

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  // Only plain numbers count up; "501(c)(3)" would briefly read "0(c)(3)".
  const target = /^\d+$/.test(value) ? Number(value) : Number.NaN

  useGSAP(() => {
    if (!ref.current || Number.isNaN(target)) return
    const state = { value: 0 }
    gsap.to(state, {
      value: target,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      onUpdate: () => {
        if (ref.current) ref.current.textContent = `${Math.round(state.value)}`
      },
    })
  }, { scope: ref })

  return <span ref={ref}>{value}</span>
}
