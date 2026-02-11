"use client"

import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { getNoteById, getNotes } from "../../lib/notes"

interface Note {
  _id: string
  title: string
  description: string
  archived?: boolean
}

export default function Page() {
  const { id } = useParams()
  const router = useRouter()

  const [note, setNote] = useState<Note | null >(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    const fetchNote = async () => {

      try {
        const data = await getNotes()
        const filteredData=data.find((n)=>n._id===id)
         setNote(filteredData )
        
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchNote()
  }, [id])

  if (loading) return <p className="text-center mt-10">Loading...</p>

  if (!note)
    return (
      <p className="text-center mt-10 text-red-500">
        Note not found
      </p>
    )

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 border rounded-xl shadow-md">
      <h1 className="text-2xl font-bold mb-4">{note.title}</h1>
      <p className="text-gray-600 mb-4">{note.description}</p>
      <p className="text-sm">
        Status: {note.archived ? "Archived" : "Active"}
      </p>

      <button
        onClick={() => router.back()}
        className="mt-6 bg-blue-500 text-white px-4 py-2 rounded-lg"
      >
        Go Back
      </button>
    </div>
  )
}
