import { useState, useEffect } from 'react'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'

function App() {
  const [notes, setNotes] = useState([])
  const [editIndex, setEditIndex] = useState(null)

  // Load from localStorage
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem('notes'))
    if (savedNotes) {
      setNotes(savedNotes)
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  const addNote = (note) => {
    setNotes([...notes, note])
  }

  const deleteNote = (index) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this note?')
    if (!confirmDelete) return

    setNotes(notes.filter((_, i) => i !== index))
  }

  const startEdit = (index) => {
    setEditIndex(index)
  }

  const updateNote = (updatedNote) => {
    const updatedNotes = [...notes]
    updatedNotes[editIndex] = updatedNote
    setNotes(updatedNotes)
    setEditIndex(null)
  }

  return (
    <div className="app-container">
      <h1>React Notes App</h1>

      <NoteForm
        addNote={addNote}
        updateNote={updateNote}
        editNote={editIndex !== null ? notes[editIndex] : null}
      />

      <NoteList
        notes={notes}
        deleteNote={deleteNote}
        startEdit={startEdit}
      />
    </div>
  )
}

export default App
