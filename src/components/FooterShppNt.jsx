export default function Footer({ items }){
    // Guard clause
    // if(items.length===0){return <footer className="kontainer p-2 bg-[#bc6c25] text-white font-semibold text-center rounded-b-xl">
    //     <p>Daftar belanjaan masih kosong!</p>
    // </footer>} 

    let totalItems=items.length
    let checkedItems=items.filter(item=>item.checked).length
    let percentage=Math.round((checkedItems/totalItems)*100)

    // if(isNaN(percentage)){ percentage=0 }

    return <footer className="kontainer p-2 bg-[#bc6c25] text-white font-semibold text-center rounded-b-xl">
        {(items.length===0)?<p>Daftar belanjaan masih kosong!</p>:<p>Ada {totalItems} barang di daftar belanjaan, {checkedItems} barang sudah dibeli ({percentage}%)</p>}

        {/* <p>Ada {totalItems} barang di daftar belanjaan, {checkedItems} barang sudah dibeli ({percentage}%)</p> */}
    </footer>}