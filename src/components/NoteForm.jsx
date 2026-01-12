import { useState, useEffect } from 'react'

function NoteForm({ addNote, updateNote, editNote }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title)
      setDescription(editNote.description)
    }
  }, [editNote])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (title === '' || description === '') return

    if (editNote) {
      updateNote({ title, description })
    } else {
      addNote({ title, description })
    }

    setTitle('')
    setDescription('')
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h3>{editNote ? 'Edit Note' : 'Add Note'}</h3>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button type="submit">
        {editNote ? 'Update Note' : 'Add Note'}
      </button>
    </form>
  )
}

export default NoteForm
