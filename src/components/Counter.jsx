import { useState } from 'react'

export default function Counter(){
    let [counters,setCounters]=useState(0)

    function handleInc(){ setCounters(counters+1) }
    function handleDec(){ setCounters(counters-1) }
    function handleReset(){ setCounters(counters=0) }

    return <div className="mb-5 flex flex-col w-max">
        <div className="mb-3">
            <button className="p-2 size-10 inline-block rounded-lg font-semibold cursor-pointer bg-red-500 text-white" onClick={handleDec}>-</button>
            <span className="mx-10 font-semibold">{counters}</span>
            <button className="p-2 size-10 inline-block rounded-lg font-semibold cursor-pointer bg-blue-500 text-white" onClick={handleInc}>+</button>
        </div>
        <button className="mx-auto py-2 px-4 inline-block rounded-lg font-semibold cursor-pointer bg-yellow-500 text-white" onClick={handleReset}>Reset</button>
    </div>
}