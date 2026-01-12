import React, { useState, useEffect, useImperativeHandle, forwardRef } from 'react'
import { Chess } from 'chess.js'

const pieceUnicode = {
  wp: '♙', wn: '♘', wb: '♗', wr: '♖', wq: '♕', wk: '♔',
  bp: '♟', bn: '♞', bb: '♝', br: '♜', bq: '♛', bk: '♚'
}

function squareColor(file, rank){
  const f = file.charCodeAt(0) - 'a'.charCodeAt(0)
  const r = rank - 1
  return (f + r) % 2 === 0 ? '#F0D9B5' : '#B58863'
}

const Board = forwardRef(function Board({ fenProp, onMove, orientation='white' }, ref){
  const [game, setGame] = useState(new Chess())
  const [fen, setFen] = useState(game.fen())
  const [selected, setSelected] = useState(null)

  useEffect(()=>{
    if(fenProp){
      const g = new Chess(fenProp)
      setGame(g); setFen(g.fen()); setSelected(null)
    }
  }, [fenProp])

  useImperativeHandle(ref, ()=>({ reset: ()=>{ const g=new Chess(); setGame(g); setFen(g.fen()); setSelected(null) } }))

  function handleSquareClick(square){
    const g = new Chess(game.fen())
    if(selected){
      const move = g.move({ from: selected, to: square, promotion: 'q' })
      if(move){
        setGame(g); setFen(g.fen()); setSelected(null)
        if(onMove) onMove(move, g.fen())
        return
      } else {
        setSelected(square)
      }
    } else {
      setSelected(square)
    }
  }

  const files = ['a','b','c','d','e','f','g','h']
  const ranks = orientation === 'white' ? [8,7,6,5,4,3,2,1] : [1,2,3,4,5,6,7,8]
  const pos = {}
  for(let r=8;r>=1;r--){
    for(let f=0;f<8;f++){
      const sq = files[f] + r
      const piece = game.get(sq)
      if(piece){
        const key = (piece.color==='w'?'w':'b') + piece.type
        pos[sq] = pieceUnicode[key] || ''
      }
    }
  }

  return (
    <div style={{display:'inline-block', borderRadius:8, boxShadow:'0 6px 14px rgba(0,0,0,0.08)'}}>
      <div style={{display:'grid', gridTemplateColumns:'repeat(8,56px)'}}>
        {ranks.map(rank=>files.map(file=>{
          const sq = file + rank
          const bg = squareColor(file, rank)
          const isSelected = selected === sq
          return (
            <div key={sq} onClick={()=>handleSquareClick(sq)} style={{width:56, height:56, background:bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, cursor:'pointer', boxSizing:'border-box', border: isSelected ? '3px solid #6A5ACD' : '1px solid rgba(0,0,0,0.04)'}}>
              <div>{pos[sq] || ''}</div>
            </div>
          )
        })).flat() }
      </div>
    </div>
  )
})

export default Board
