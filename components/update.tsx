"use client"

import { useEffect, useState } from "react"
import form from './form';

export default function Update() {
  const [getData, setGetData] = useState(null)
  const handleUpdate = async () => {
    // const res = await fetch("http://localhost:5000/api/notes/698443180e01d75fb4c2a5e1", {
    //       method:"PUT",
    //       body:JSON.stringify({
    //         title:"updated title",
    //         description:"updated description",
    //         archived:true
    //       }),
    //       headers:{"Content-Type":"application/json"}
    // })
    const res = await fetch("http://localhost:5000/api/notes/698447340e01d75fb4c2a5f1",{
        method:"GET",
        cache:"no-cache",
        headers:{"Content-Type":"application/json"}
    })
   
    // console.log(await res.json())
    const data =res
    setGetData(data)
  }
  useEffect(()=>{

  })
  return (
    <div>
      <button onClick={handleUpdate}>Update Note</button>
      <form>
        <div>
          <div>title:{getData?.title}</div>
        </div>
      </form>
    </div>
  )
}
