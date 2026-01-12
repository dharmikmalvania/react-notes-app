import { useState, useEffect } from 'react'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'

function App() {
  const [notes, setNotes] = useState([])
  const [editIndex, setEditIndex] = useState(null)
  
  // NEW: State for the delete modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [noteIndexToDelete, setNoteIndexToDelete] = useState(null);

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

  // UPDATED: deleteNote now triggers the modal instead of window.confirm
  const deleteNote = (index) => {
    setNoteIndexToDelete(index);
    setShowDeleteModal(true);
  }

  // NEW: Function to confirm deletion from the modal
  const confirmDelete = () => {
    if (noteIndexToDelete !== null) {
      setNotes(notes.filter((_, i) => i !== noteIndexToDelete));
      setShowDeleteModal(false);
      setNoteIndexToDelete(null);
    }
  };

  // NEW: Function to cancel deletion from the modal
  const cancelDelete = () => {
    setShowDeleteModal(false);
    setNoteIndexToDelete(null);
  };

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

      {/* NEW: Custom Delete Modal JSX */}
      {showDeleteModal && (
        <div className="modal-overlay" onClick={cancelDelete}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete this note? This action cannot be undone.</p>
            <div className="modal-buttons">
              <button className="modal-cancel" onClick={cancelDelete}>Cancel</button>
              <button className="modal-confirm" onClick={confirmDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App