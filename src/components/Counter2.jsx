import { useState } from 'react'

export default function Counter2(){
    let [counters,setCounters]=useState(0)

    function handleInc(){
        if(counters<9){ setCounters(counters+1) }
        else if(counters>=9){ setCounters(counters='Done!') }
    }
    function handleDec(){
        if(counters>0){ setCounters(counters-1) }
        else if(counters<=0){ setCounters(counters='Done!') }
    }
    function handleReset(){ setCounters(counters=0) }

    return <div className="mb-5 flex flex-col w-max">
        <div className="mb-3">
            <button className="p-2 size-10 inline-block rounded-lg font-semibold cursor-pointer bg-red-500 text-white disabled:bg-black disabled:cursor-default" onClick={handleDec} disabled={typeof(counters)==='string'?true:false}>-</button>
            <span className="mx-10 font-semibold">{counters}</span>
            <button className="p-2 size-10 inline-block rounded-lg font-semibold cursor-pointer bg-blue-500 text-white disabled:bg-black disabled:cursor-default" onClick={handleInc} disabled={typeof(counters)==='string'?true:false}>+</button>
        </div>
        <button className="mx-auto py-2 px-4 inline-block rounded-lg font-semibold cursor-pointer bg-yellow-500 text-white disabled:bg-black disabled:cursor-default" onClick={handleReset} disabled={typeof(counters)==='number'?true:false}>Reset</button>
    </div>
}