import { useState } from "react"

export default function Form({ onAddItem }){
    let [name,setName]=useState('')
    let [quantity,setQuantity]=useState(1)

    function handleSubmit(e){
        e.preventDefault()
        // Membuat guard clause (Utk menjaga jika memasukkan string kosong)
        if(!name || !quantity || quantity<=0){return}

        let newItem={ name,quantity,id:Date.now(),checked:false }
        onAddItem(newItem)

        // console.log(newItem)

        setName('')
        setQuantity(1)
    }

    return <form action="" onSubmit={handleSubmit} className="p-2 bg-[#dda15e]" noValidate>
        <p className="mb-2 text-xl text-center font-semibold">Hari ini belanja apa kita?</p>
        <div className="flex mb-2 justify-center">
            <input list="quantity" className="p-1 mr-3 bg-white w-15 rounded-full text-center cursor-pointer" value={quantity} min="1" type="number" required autoComplete="off" onChange={(e)=>setQuantity(e.target.value)}/>
            <datalist id="quantity">
                <option value="1"/><option value="2"/><option value="3"/><option value="4"/><option value="5"/>
                <option value="6"/><option value="7"/><option value="8"/><option value="9"/>
            </datalist>
            <input type="text" placeholder="Nama barang..."
                className="w-1/2 mr-3 bg-white rounded-full text-center"
                autoComplete="off"
                autoFocus
                required
                value={name}
                        // Mengambil nilai didlm tag input & dimasukkan nilainya ke variabel state 
                onChange={(e)=>setName(e.target.value)}
            />
            <button className="px-3 bg-[#283618] text-white font-semibold rounded-full cursor-pointer">Tambah</button>
        </div>
    </form>}