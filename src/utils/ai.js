import { Chess } from 'chess.js'

const pieceValue = { p:1, n:3, b:3, r:5, q:9, k:0 }

function evaluateBoard(chess) {
  const board = chess.board()
  let score = 0
  for (let r of board) {
    for (let p of r) {
      if (p) {
        const val = pieceValue[p.type] || 0
        score += p.color === 'w' ? val : -val
      }
    }
  }
  return score
}

function minimax(chess, depth, isMaximizing) {
  if (depth === 0 || chess.game_over()) {
    return { score: evaluateBoard(chess) }
  }
  const moves = chess.moves()
  let bestMove = null
  if (isMaximizing) {
    let maxEval = -Infinity
    for (let mv of moves) {
      const c = new Chess(chess.fen())
      c.move(mv)
      const evalObj = minimax(c, depth-1, false)
      if (evalObj.score > maxEval) {
        maxEval = evalObj.score
        bestMove = mv
      }
    }
    return { score: maxEval, move: bestMove }
  } else {
    let minEval = Infinity
    for (let mv of moves) {
      const c = new Chess(chess.fen())
      c.move(mv)
      const evalObj = minimax(c, depth-1, true)
      if (evalObj.score < minEval) {
        minEval = evalObj.score
        bestMove = mv
      }
    }
    return { score: minEval, move: bestMove }
  }
}

export function getAIMove(fen, level=1) {
  const depth = Math.min(3, 1 + Math.floor(level/4))
  const chess = new Chess(fen)
  const result = minimax(chess, depth, chess.turn() === 'w')
  if (!result.move) return null
  const c = new Chess(fen)
  const legal = c.moves({ verbose: true })
  for (let m of legal) {
    if (m.san === result.move || m.san === result.move.replace(/x/g,'')) {
      return m.from + m.to
    }
  }
  const fallback = legal[Math.floor(Math.random()*legal.length)]
  return fallback ? fallback.from+fallback.to : null
}
