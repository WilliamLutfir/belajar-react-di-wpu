import { useState } from 'react'

// State & Hooks
export default function Likes(){
                      // function Hook
    let [likes,setLikes]=useState(0)

    function handleClick(){ setLikes(likes+1) }

    return <div className="mb-5">
        <button className="p-2 rounded-lg font-semibold cursor-pointer bg-red-400 text-white" onClick={handleClick}>Like ({likes})</button>
    </div>}