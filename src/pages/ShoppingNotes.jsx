import { useState } from "react"

import Header from "../components/HeaderShppNt"
import Form from "../components/FormShppNt"
import GroceryList from "../components/GroceryListShppNt"
import Footer from "../components/FooterShppNt"

let groceryItems=[
    {id: 1,
    name: 'Kopi Bubuk',
    quantity: 2,
    checked: true,},
    {id: 2,
    name: 'Gula Pasir',
    quantity: 5,
    checked: false,},
    {id: 3,
    name: 'Air Mineral',
    quantity: 3,
    checked: false,}]

export default function ShoppingNotes(){
    let [items,setItems]=useState(groceryItems)

    function handleAddItem(item){
               // Menggunakan konsep immutability
        setItems([...items,item])
    }
    function handleDeleteItem(id){
        setItems(
            /*items=>*/items.filter(item=>item.id !== id)
        )
    }
    function handleToggleItem(id){
        setItems(
            items.map(item=>item.id===id?{...item,checked:!item.checked}:item)
        )
    }
    function handleClearItems(){ setItems([]) }

    return <main className="kontainer shadow-xl" style={{padding:0,width:'calc(100% - 24px)'}}>
        <Header/>
          {/* handleAddItem berpasangan dgn onAddItem  */}
        <Form onAddItem={handleAddItem}/>
        <GroceryList items={items} onDeleteItem={handleDeleteItem} onToggleItem={handleToggleItem} onClearItems={handleClearItems}/>
        <Footer items={items}/>
    </main>}