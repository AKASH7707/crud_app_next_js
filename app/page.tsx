"use client"

import { useState } from "react";

export default function Home() {
  
  const [noteData, setNoteData] = useState({
    name:"",
    note:""
  })

  const addData = async () => {
    try {
      let apiResponse = await fetch("/api/notes", {
        method:'POST',
        body: JSON.stringify(noteData)
      })
      console.log(apiResponse)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <section className="flex justify-center mt-30">
      <div className="grid justify-center gap-4 border border-black p-10 text-center bg-mauve-300">
        <input onChange={(e) => setNoteData({...noteData, name:e.target.value})} className="border bg-white border-black text-2xl placeholder:text-center" placeholder="Name" type="text" />
        <textarea onChange={(e) => setNoteData({...noteData, note:e.target.value})} className="border bg-white border-black text-2xl placeholder:text-center w-100" placeholder="Enter your note" rows={4} ></textarea>
        <div>
          <button onClick={addData} className="bg-indigo-700 text-white px-4 py-1 text-2xl rounded-2xl hover:cursor-pointer">Add</button>
        </div>
      </div>
    </section>
  );
}
