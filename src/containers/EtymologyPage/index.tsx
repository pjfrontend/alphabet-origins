import { useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { setId } from '../../store/actions'
import type { ParamType } from '../../store/types'
import { atlas } from '../../content'
import { Hero } from '../../components/Hero'
import { FieldNotes } from '../../components/FieldNotes'
import { HieroglyphicsHeader } from '../../components/HieroglyphicsHeader'
import { EtymologyCard } from '../../components/EtymologyCard'
import './style.css'

export const EtymologyPage = () => {
  const { id }: ParamType = useParams()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const logograms = useAppSelector((s) => s.logograms)
  const atlasRef = useRef<HTMLElement>(null)

  // The URL is the source of truth; anything unknown falls back to the first letter (Aleph).
  const requested = id ? parseInt(id, 10) : NaN
  const activeId = logograms.some((l) => l.id === requested) ? requested : (logograms[0]?.id ?? 1)
  const index = Math.max(0, logograms.findIndex((l) => l.id === activeId))
  const logo = logograms[index]
  const prevId = logograms[(index - 1 + logograms.length) % logograms.length].id!
  const nextId = logograms[(index + 1) % logograms.length].id!

  useEffect(() => {
    dispatch(setId(activeId))
  }, [activeId, dispatch])

  // Arriving from a glyph on the Write page: bring the atlas into view.
  const arrivedViaLetter = Boolean(id)
  useEffect(() => {
    if (!arrivedViaLetter) return
    atlasRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
  }, [activeId, arrivedViaLetter])

  // Left / right arrow keys step through the alphabet.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'ArrowLeft') navigate(`/hieroglyphics/${prevId}`)
      if (e.key === 'ArrowRight') navigate(`/hieroglyphics/${nextId}`)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate, prevId, nextId])

  return (
    <>
      <Hero sample={logograms[0]} />

      <section id="atlas" ref={atlasRef} className="atlas shell" aria-labelledby="atlas-title">
        <p className="eyebrow">{atlas.eyebrow}</p>
        <h2 id="atlas-title" className="section-title">{atlas.title}</h2>
        <p className="atlas__hint">{atlas.hint}</p>
        <HieroglyphicsHeader activeId={activeId} />
        <EtymologyCard logogram={logo} total={logograms.length} prevId={prevId} nextId={nextId} />
      </section>

      <FieldNotes />
    </>
  )
}
