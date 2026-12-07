import { fieldNotes } from '../../content'
import './style.css'

const numerals = ['I', 'II', 'III']

export const FieldNotes = () => (
  <section id="about" className="notes shell" aria-labelledby="notes-title">
    <p className="eyebrow">Behind the project</p>
    <h2 id="notes-title" className="section-title">Field notes</h2>
    <div className="notes__grid">
      {fieldNotes.map((note, i) => (
        <article className="note-card" key={note.title}>
          <span className="note-card__num" aria-hidden="true">{numerals[i]}</span>
          <p className="note-card__kicker">{note.kicker}</p>
          <h3 className="note-card__title">{note.title}</h3>
          <p className="note-card__body">{note.body}</p>
        </article>
      ))}
    </div>
  </section>
)
