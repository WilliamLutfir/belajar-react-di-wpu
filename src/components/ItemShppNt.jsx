export default function Item({ item,onDeleteItem,onToggleItem }){return <li className="flex flex-row justify-center gap-x-3 items-center p-2 border-b-2 border-b-blue-500" key={item.id}>
    <input type="checkbox" id={item.id} className="cursor-pointer size-[20px] peer" checked={item.checked} onChange={()=>onToggleItem(item.id)}/>
    <label htmlFor={item.id} className="text-lg cursor-pointer peer-checked:line-through">{item.quantity} {item.name}</label>
    <button className="inline-block text-white font-semibold bg-red-500 rounded-full size-[28px] cursor-pointer justify-center items-center" onClick={()=>onDeleteItem(item.id)}><div className="w-full h-full">&times;</div></button>
</li>}