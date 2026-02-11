"use client"
import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { getNotes, updateNote } from "../../../lib/notes"


export default function Page() {
  const { id } = useParams()
  const router = useRouter()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [archived, setArchived] = useState(false)
  const [loading, setLoading]=useState(false)

  useEffect(() => {
    const fetchNote = async () => {
      const notes = await getNotes()
      const note = notes.find((n) => n._id === id)

      if (note) {
        setTitle(note.title)
        setDescription(note.description)
        setArchived(note.archived || false)
      }
    }

    fetchNote()
    
  }, [id])

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setLoading(true)
      await updateNote(id as string, {
        title,
        description,
        archived,
      })
      

    
      router.refresh()
        router.push("/")
    } catch (error) {
      console.error(error)
    }finally{
      setLoading(false)
    }
  }

    const borderAndOutline =
   "w-full py-3 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"


  return (
    <form
      onSubmit={handleUpdate}
      className="border p-4 m-4 flex flex-col gap-y-3"
    >
      <div>
        <label>Title</label>
        <input
          className={`${borderAndOutline} mt-2`}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="your title name"
        />
      </div>

      <div>
        <label>Description</label>
        <textarea
          rows={6}
          className={`${borderAndOutline} mt-2`}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-2">
        <label>Archive</label>
        <input
          type="checkbox"
          checked={archived}
          onChange={(e) => setArchived(e.target.checked)}
        />
      </div>

      <button className="bg-blue-500 text-white py-3 w-xl mx-auto rounded-lg">
        {loading?"loading":"Update"}
      </button>
    </form>
  )
}
