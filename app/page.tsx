import CreateNote from "../components/create"
import Update from "../components/update"
import NoteCard from "../components/NoteCard"
import Navbar from "../components/navbar/Navbar"


const Page = async () => {

  const res = await fetch("http://localhost:5000/api/notes", {
    method: "GET",
    cache: "no-store", 
  })

  if (!res.ok) {
    throw new Error("Failed to fetch notes")
  }
   const notes = await res.json()
  

  return (
    <div className="p-6">
     <div className="mb-3 text-right flex justify-end items-center h-20 ">
       <Navbar  />
     </div>
      <NoteCard notes={notes} />
    </div>
  )
}

export default Page

