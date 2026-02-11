import { useState } from "react"

export default function form() {
    const [title, setTitle]=useState("");
    const [description, setDescription]=useState("");
    const [loading, setLoading]=useState<boolean>(false)
  return (
    <form  className="border p-3 ">
      <div>
        <input type="text" name="title" value={title} />
      </div>
      <div>
        <textarea name="description" id="">
         Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi consequuntur ratione reprehenderit quas aperiam alias dolore officia eaque adipisci dolores qui ipsum, dignissimos dicta, impedit, aliquam nemo cumque accusantium unde.
        </textarea>
      </div>
    </form>
  )
}
