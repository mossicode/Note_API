"use client"
import Link from "next/link"
import { deleteNote, updateNote } from "../lib/notes";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
function NoteCard({notes}:any) {
  const searchParams=useSearchParams();
  const archivedFilter=searchParams.get("archived");
   const filteredNotes = notes.filter((note) => {
    const matchesArchived =
      archivedFilter === null
        ? true
        : String(note.archived) === archivedFilter

    return matchesArchived
  })
    const [deleteLoading, setDeleteLoading]=useState<string | null>(null)
    const [loadingId, setLoadingId] = useState<string | null>(null)
    const router=useRouter()

    const handleDelete = async (id:any)=>{
       try {
         setDeleteLoading(id)
        await deleteNote(id)
       } catch (error) {
        console.log(error)
       }finally{
        router.refresh();
         setDeleteLoading(null)
       }
    }
const handleArchiveActive = async (note: any) => {
  try {
    setLoadingId(note._id)

    await updateNote(note._id, {
      title: note.title,
      description: note.description,
      archived: !note.archived,
    })

    router.refresh()
  } catch (error) {
    console.error(error)
  } finally {
    setLoadingId(null)
  }
}


  return (
    
   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 ">
   {
    filteredNotes.map((note)=>(
   <div key={note._id} className="border border-gray-500 rounded-lg p-4 mb-3 gap-y-2 flex flex-col relative ">
        <div className="flex justify-between items-center">
            <Link href={`/${note._id}`} className="font-bold">{note.title}</Link>
            <Link href={`/update/${note._id}`} className="cursor-pointer text-green-600">Edit</Link >
        </div>
            {note.description && (
            <Link href={`/${note._id}`} className="pb-2 text-gray-500">
                {note.description.length > 30
                ? note.description.slice(0, 30) + "..."
                : note.description}
            </Link>
            )}
        <p className="text-gray-400">
            Created at: {new Date(note.createdAt).toLocaleDateString()}
        </p>

        <div className="flex gap-x-1">
            <button 
               className={`flex-1 rounded-lg ${note.archived?"bg-green-500 ":"bg-blue-500"}`}
             onClick={() => handleArchiveActive(note)}
               >
                
            {loadingId === note._id
                ? "Loading..."
                : note.archived
                ? "Active"
                : "Archive"}
               </button>
            <button
              onClick={() => {
              if (confirm("You wanna delete?")) {
                 handleDelete(note._id);
               }
            }}
            className="bg-red-400 text-white flex-1 py-2 rounded-lg" 
             
            >{deleteLoading===note._id?"deleting":"Delete"}</button>
        </div>
    </div>
    ))
   }
   </div>
  )
}

export default NoteCard