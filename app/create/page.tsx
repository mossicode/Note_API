"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createNote } from "../../lib/notes"

export default function Page() {
  const router = useRouter()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [archived, setArchived] = useState(false)

  const [errors, setErrors] = useState<{ title?: string; description?: string }>({})

  const inputStyle =
    "w-full py-3 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors: { title?: string; description?: string } = {}

    if (!title.trim()) newErrors.title = "Title is required"
    if (!description.trim()) newErrors.description = "Description is required"

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return
    try {
      await createNote({
        title,
        description,
        archived,
      })

      router.push("/")
      router.refresh()
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto mt-10 border p-6 rounded-xl shadow-md flex flex-col gap-5"
    >
      {/* Title */}
      <div>
        <label className="font-medium">Title</label>
        <input
          className={`${inputStyle} mt-2 ${
            errors.title ? "border-red-500 focus:ring-red-500" : ""
          }`}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Your title name"
        />
        {errors.title && (
          <p className="text-red-500 text-sm mt-1">{errors.title}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="font-medium">Description</label>
        <textarea
          rows={6}
          className={`${inputStyle} mt-2 ${
            errors.description ? "border-red-500 focus:ring-red-500" : ""
          }`}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {errors.description && (
          <p className="text-red-500 text-sm mt-1">{errors.description}</p>
        )}
      </div>

      {/* Archive */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={archived}
          onChange={(e) => setArchived(e.target.checked)}
          className="w-4 h-4"
        />
        <label className="font-medium">Archive</label>
      </div>

      {/* Button */}
      <button
        type="submit"
        className="bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-bold transition"
      >
        Create
      </button>
    </form>
  )
}
