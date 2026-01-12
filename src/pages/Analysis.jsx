import { useState } from 'react'
import Board from '../components/chess/Board'
import { Chess } from 'chess.js'
import { getAIMove } from '../utils/ai'

export default function Analysis(){
  const [fen, setFen] = useState(new Chess().fen())
  const [result, setResult] = useState(null)

  async function analyze(){
    const best = getAIMove(fen, 8)
    setResult({ bestmove: best, note: 'Local engine suggestion (minimax)' })
  }

  return (
    <div className='max-w-4xl mx-auto'>
      <div className='bg-white p-4 rounded shadow'>
        <h3 className='font-semibold mb-2'>Position Analysis</h3>
        <Board fenProp={fen} />
        <textarea className='w-full mt-3 border p-2' value={fen} onChange={e=>setFen(e.target.value)} />
        <div className='mt-2'><button onClick={analyze} className='px-3 py-2 bg-[#6A5ACD] text-white rounded'>Analyze</button></div>
        {result && <pre className='mt-3 bg-gray-100 p-2 rounded'>{JSON.stringify(result,null,2)}</pre>}
      </div>
    </div>
  )
}
