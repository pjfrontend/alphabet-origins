import { useMemo } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { setSearch } from '../../store/actions'
import { toSlots } from '../../lib/transliterate'
import { write } from '../../content'
import { ScriptLine } from '../../components/ScriptLine'
import './style.css'

export const WriteHieroglyphics = () => {
  const dispatch = useAppDispatch()
  const letterMappings = useAppSelector((s) => s.letterMappings)
  const logograms = useAppSelector((s) => s.logograms)
  // The text lives in the store, so it survives hopping to a letter and back.
  const search = useAppSelector((s) => s.search)

  const slots = useMemo(() => toSlots(search, letterMappings), [search, letterMappings])

  return (
    <section className="write shell" aria-labelledby="write-title">
      <p className="eyebrow">{write.eyebrow}</p>
      <h1 id="write-title" className="section-title section-title--page">{write.title}</h1>
      <p className="write__intro">{write.intro}</p>

      <div className="write__input">
        <label htmlFor="write-input" className="sr-only">Text to translate</label>
        <input
          id="write-input"
          type="text"
          autoComplete="off"
          spellCheck={false}
          placeholder={write.placeholder}
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => dispatch(setSearch(''))}
          disabled={search === ''}
        >
          Clear
        </button>
      </div>

      <div className="write__examples" aria-label="Examples">
        <span className="write__examples-label">Try</span>
        {write.examples.map((example) => (
          <button key={example} type="button" className="chip" onClick={() => dispatch(setSearch(example))}>
            {example}
          </button>
        ))}
      </div>

      <div className="write__results" aria-live="polite">
        <ScriptLine script="hieroglyph" slots={slots} logograms={logograms} large />
        <ScriptLine script="phoenician" slots={slots} logograms={logograms} large />
        <ScriptLine script="greek" slots={slots} logograms={logograms} />
        <ScriptLine script="latin" slots={slots} logograms={logograms} />
      </div>
      {slots.length === 0 && <p className="write__empty">{write.empty}</p>}

      <p className="disclaimer">{write.disclaimer}</p>
    </section>
  )
}
