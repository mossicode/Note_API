"use client"

import { Note } from "../lib/notes"
import Card from "./card"

export default function NotesList({
  notes,
  onDeleted,
}: {
  notes: Note[]
  onUpdated: () => void
  onDeleted: () => void
}) {
  return (
    <div className="space-y-4">
      {notes.map((note) => (
        <Card key={note._id} note={note}  onDeleted={onDeleted} />
      ))}
    </div>
  )
}
