import React from 'react'
import { Chess } from 'chess.js'

export default function MoveList({ fen }) {
  const moves = []
  try {
    const g = new Chess(fen)
    const history = g.history()
    for (let i=0;i<history.length;i+=2) {
      const a = history[i] || ''
      const b = history[i+1] || ''
      moves.push({ moveNumber: (i/2)+1, white: a, black: b })
    }
  } catch(e){}
  return (
    <div className='bg-white p-4 rounded shadow'>
      <h3 className='font-semibold mb-2'>Move List</h3>
      <ol>
        {moves.map(m=>(
          <li key={m.moveNumber}><strong>{m.moveNumber}.</strong> {m.white} {m.black}</li>
        ))}
      </ol>
    </div>
  )
}
