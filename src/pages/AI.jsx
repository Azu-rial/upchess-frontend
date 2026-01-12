import { useState } from 'react'
import Board from '../components/chess/Board'
import MoveList from '../components/chess/MoveList'
import { getAIMove } from '../utils/ai'
import { Chess } from 'chess.js'

export default function AI(){
  const [fen, setFen] = useState(new Chess().fen())
  const [level, setLevel] = useState(3)

  async function onMove(source, target){
    const g = new Chess(fen)
    const move = g.move({ from: source, to: target, promotion: 'q' })
    if(!move) return false
    setFen(g.fen())
    const best = getAIMove(g.fen(), level)
    if(best){
      const g2 = new Chess(g.fen())
      g2.move({ from: best.slice(0,2), to: best.slice(2,4), promotion: 'q' })
      setFen(g2.fen())
    }
    return true
  }

  return (
    <div className='max-w-4xl mx-auto'>
      <div className='bg-white p-4 rounded shadow'>
        <h3 className='font-semibold mb-2'>Play vs AI</h3>
        <label>Difficulty:
          <select value={level} onChange={e=>setLevel(+e.target.value)} className='ml-2 border p-1 rounded'>
            {[1,2,3,4,5,6,7,8,9,10].map(n=>(<option key={n} value={n}>{n}</option>))}
          </select>
        </label>
        <div className='mt-4'>
          <Board fenProp={fen} onMove={(m,f)=>onMove(m.from,m.to)} />
        </div>
        <div className='mt-3'><MoveList fen={fen} /></div>
      </div>
    </div>
  )
}
