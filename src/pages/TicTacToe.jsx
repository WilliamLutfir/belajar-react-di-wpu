import { useState } from 'react'

function Square({ value,onSquareClick }){
    // Telah di Lifting State Up!
    // let [value,setValue]=useState('')
    // function handleClick(){ setValue('X') }

    return <button className="font-semibold border size-10 cursor-pointer" onClick={onSquareClick}>{value}</button>
}

                      // Akan menerima keadaan dari array boardnya
function calculateWinner(squares){
    let lines=[
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ]
    for(let i=0;i<lines.length;i+=1){
        // let a=lines[i][0] // 0 -> 3
        // let b=lines[i][1] // 1 -> 4
        // let c=lines[i][2] // 2 -> 5
        let [a,b,c]=lines[i]

        // ['X','X','X','O','O',null,null,null,null]
        if(squares[a] && squares[a]===squares[b] && squares[a]===squares[c]){
                        // Mau pilih variabel a atau b atau c, sama saja! 
            return squares[a]
        }
    }

    return false
}

function Board({ xIsNext,squares,onPlay }){
      // Menyimpn semua keadaan dari komponen kecil square
    // let [squares,setSquares]=useState(Array(9).fill(null))
    // Atur pertama kali gilirannya X 
    // let [xIsNext,setXIsNext]=useState(true)

          // Fungsi handleClick() ini akan mengubah isi dari array state 'squares' dgn cara membuat array baru berdasarkn klik pemain!
    function handleClick(i){
        // Cek jika komponen kecil 'Square' sdh ada isinya, jgn dijlnkn fungsi handleClick()-nya
        if(squares[i] || calculateWinner(squares)) return

         // Keadaan dari array state 'squares' berikutnya
        let nextSquares=squares.slice()
                     // Menduplikat array state 'squares'
        
        // Cek giliran main
        // if(xIsNext){ nextSquares[i]='X' }
        // else{ nextSquares[i]='O' }
        nextSquares[i]=xIsNext?'X':'O'

     // Array state 'squares' lama ditimpa nilainya dgn Array state 'nextSquares' yg baru
        // setSquares(nextSquares)

        // tukar giliran main
        // setXIsNext(!xIsNext)

        onPlay(nextSquares)
    }

    let winner=calculateWinner(squares)
    let status=''
    if(winner){ status=`Pemenangnya adalah <b>${winner}</b>!` }
    else if(!squares.includes(null)){ status='Hasilnya <b>Seri!</b>' }
    else{ status=`<b>Giliran :</b> ${xIsNext?'X':'O'}` }

    return <>
        <p className="p" dangerouslySetInnerHTML={{ __html: status }}></p>
        <div className="p flex flex-wrap w-[120px] bg-white">
                                                   {/* Agar fungsi event handlernya tdk lgsg jln, harus ada aksi klik dlu baru fungsi event handler akn dijlnkn, dgn cara dimasukkn lgi ke dlm anonimous arrow function! */}
            <Square value={squares[0]} onSquareClick={ ()=>handleClick(0) }/>
            <Square value={squares[1]} onSquareClick={ ()=>handleClick(1) }/>
            <Square value={squares[2]} onSquareClick={ ()=>handleClick(2) }/>
            <Square value={squares[3]} onSquareClick={ ()=>handleClick(3) }/>
            <Square value={squares[4]} onSquareClick={ ()=>handleClick(4) }/>
            <Square value={squares[5]} onSquareClick={ ()=>handleClick(5) }/>
            <Square value={squares[6]} onSquareClick={ ()=>handleClick(6) }/>
            <Square value={squares[7]} onSquareClick={ ()=>handleClick(7) }/>
            <Square value={squares[8]} onSquareClick={ ()=>handleClick(8) }/>
        </div>
        <a href="/practices/tictactoe" className='btn p-6'>Reset</a>
    </>}

export default function Game(){
    // Atur pertama kali gilirannya X
    // let [xIsNext,setXIsNext]=useState(true)
    
    // Array kelola histori
    let [history,setHistory]=useState([Array(9).fill(null)])

    let [currentMove,setCurrentMove]=useState(0)
    // cek giliran siapa? di dpt dari currentMove nilainya ganjil/genap
    let xIsNext=currentMove%2===0

                            // Mengambil elemn terakhir dari array history
    // let currentSquares=history[history.length-1]
    let currentSquares=history[currentMove]

    function jumpTo(nextMove){
        setCurrentMove(nextMove)

        // cek pd keadaan itu, itu giliran siapa?
        // setXIsNext(nextMove%2 === 0)
    }

          // fungsi utk handle setiap keadaan
    function handlePlay(nextSquares){
        // (Spread operator) utk copy array history / mencacah setiap elemen didlm array history
        // setHistory([...history,nextSquares])

                                 // Hapus elemn history, mengacu pd nomor move
        let nextHistory=[...history.slice(0,currentMove+1),nextSquares]
        setHistory(nextHistory)

        // state 'currentMove' berubah, mengacu pd nomor move 
        setCurrentMove(nextHistory.length-1)

        // tukar giliran main
        // setXIsNext(!xIsNext)
    }

     // Merangkai elemn yg ada didlm array history menjdi tombol, yg bisa pergi ke keadaan yg dimaksud!
    let moves=history.map((squares,move)=>{
                                // berisi indexnya
        let description='';

        if(move>0){ description=`Pergi ke move #${move}` }
        else{ description='Pergi ke awal' }

        return <li key={move}>
            <button className="mb-1 p-1 px-2 bg-green-300 rounded-lg cursor-pointer" onClick={()=>jumpTo(move)}>{description}</button>
        </li>
    })

    return <main className="kontainer">
        <h1>Game Tic Tac Toe</h1>
        <div className="flex">
            <div className="board mr-20">
                <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay}/>
            </div>
            <div className="info">
                <ol className="list-inside list-decimal">
                    {moves}
                </ol>
            </div>
        </div>
    </main>
}