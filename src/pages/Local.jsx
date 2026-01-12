import { useState, useRef } from 'react'
import Board from '../components/chess/Board'
import MoveList from '../components/chess/MoveList'

export default function Local(){
  const boardRef = useRef()
  const [fen, setFen] = useState(null)

  function handleMove(move, newFen){
    setFen(newFen)
  }

  return (
    <div className='flex flex-col md:flex-row gap-6'>
      <div className='bg-white p-4 rounded shadow flex-1'>
        <Board ref={boardRef} onMove={handleMove} />
      </div>
      <aside className='w-full md:w-80'>
        <MoveList fen={fen} />
      </aside>
    </div>
  )
}
