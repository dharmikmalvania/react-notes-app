function NoteItem({ note, index, deleteNote, startEdit }) {
  return (
    <div className="note-card">
      <h4>{note.title}</h4>
      <p>{note.description}</p>

      <div style={{ marginTop: '10px' }}>
        <button onClick={() => startEdit(index)}>Edit</button>
        <button
          onClick={() => deleteNote(index)}
          style={{ marginLeft: '10px', background: '#dc2626' }}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default NoteItem
