import { useState } from 'react'
import Board from '../components/chess/Board'
import MoveList from '../components/chess/MoveList'
import { getAIMove } from '../utils/ai'
import { Chess } from 'chess.js'

export default function Kids(){
  const [fen, setFen] = useState(new Chess().fen())
  const [difficulty, setDifficulty] = useState(1)

  async function onMove(source, target){
    const g = new Chess(fen)
    const move = g.move({ from: source, to: target, promotion: 'q' })
    if(!move) return false
    setFen(g.fen())
    const best = getAIMove(g.fen(), difficulty)
    if(best){
      const g2 = new Chess(g.fen())
      g2.move({ from: best.slice(0,2), to: best.slice(2,4), promotion: 'q' })
      setFen(g2.fen())
    }
    return true
  }

  return (
    <div className='max-w-3xl mx-auto'>
      <div className='bg-white p-4 rounded shadow'>
        <h3 className='font-semibold'>Kids Zone</h3>
        <p className='text-sm text-gray-600'>Adaptive AI for beginners.</p>
        <label className='block mb-2'>Starting difficulty:
          <select value={difficulty} onChange={e=>setDifficulty(+e.target.value)} className='ml-2 border p-1 rounded'>
            {[1,2,3,4,5].map(n=>(<option key={n} value={n}>{n}</option>))}
          </select>
        </label>
        <Board fenProp={fen} onMove={(m,f)=>onMove(m.from,m.to)} />
        <div className='mt-3'><MoveList fen={fen} /></div>
      </div>
    </div>
  )
}
