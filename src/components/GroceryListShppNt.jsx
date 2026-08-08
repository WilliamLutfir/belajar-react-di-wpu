import { useState } from "react"

import Item from "./ItemShppNt"

export default function GroceryList({ items,onDeleteItem,onToggleItem,onClearItems }){
    let [sortBy,setSortBy]=useState('input')
    let sortedItems

    if(sortBy==='input'){ sortedItems=items }
    else if(sortBy==='name'){
        sortedItems=items.slice().sort((a,b)=>a.name.localeCompare(b.name)) }
    else if(sortBy==='checked'){
        sortedItems=items.slice().sort((a,b)=>a.checked-b.checked)
    }

    return <><ol className="bg-white min-h-[46px]">
        {sortedItems.map(item=>(
            <Item item={item} key={item.id} onDeleteItem={onDeleteItem} onToggleItem={onToggleItem}/>
        ))}
    </ol>

    <div className="p-3 bg-[#606c38] flex justify-center">
        <select className="p-1 mr-3 bg-white text-center rounded-full cursor-pointer" value={sortBy} onChange={(e)=>setSortBy(e.target.value)}>
            <option value="input">Urutkan berdasarkan urutan input</option>
            <option value="name">Urutkan berdasarkan nama barang</option>
            <option value="checked">Urutkan berdasarkan ceklis</option>
        </select>
        <button className="px-4 py-1 text-white font-semibold bg-[#283618] cursor-pointer rounded-full" onClick={onClearItems}>Bersihkan Daftar</button>
    </div></>}