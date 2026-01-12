import { useState } from 'react'
import Board from '../components/chess/Board'
import puzzles from '../puzzles/sample.json'
import { Chess } from 'chess.js'

export default function Puzzles(){
  const [idx, setIdx] = useState(0)
  const p = puzzles[idx]
  const [fen, setFen] = useState(p.fen)
  const [solved, setSolved] = useState(false)

  function checkSolution() {
    if (fen === p.solutionFen) {
      setSolved(true)
    } else setSolved(false)
  }

  return (
    <div className='max-w-3xl mx-auto'>
      <div className='bg-white p-4 rounded shadow'>
        <h3 className='font-semibold mb-2'>Puzzles</h3>
        <Board fenProp={fen} />
        <div className='mt-3 flex gap-2'>
          <button onClick={()=>{ setIdx((idx+1)%puzzles.length); setFen(puzzles[(idx+1)%puzzles.length].fen); setSolved(false)}} className='px-3 py-2 border rounded'>Next</button>
          <button onClick={checkSolution} className='px-3 py-2 bg-[#6A5ACD] text-white rounded'>Check</button>
        </div>
        {solved && <div className='mt-3 text-green-600'>Solved! +1</div>}
      </div>
    </div>
  )
}
