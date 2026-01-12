import NoteItem from './NoteItem'

function NoteList({ notes, deleteNote, startEdit }) {
  return (
    <div className="notes-list">
      <h3>Notes List</h3>

      {notes.length === 0 && <p className="empty-text">No notes yet</p>}

      {notes.map((note, index) => (
        <NoteItem
          key={index}
          note={note}
          index={index}
          deleteNote={deleteNote}
          startEdit={startEdit}
        />
      ))}
    </div>
  )
}

export default NoteList
