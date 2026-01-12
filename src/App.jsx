import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Play from './pages/Play'
import Local from './pages/Local'
import AI from './pages/AI'
import Kids from './pages/Kids'
import Analysis from './pages/Analysis'
import Puzzles from './pages/Puzzles'
import NotFound from './pages/NotFound'

export default function App(){
  return (
    <div className='min-h-screen bg-[#FBF7FF] text-[#2D2B4F]'>
      <header className='bg-white shadow'>
        <div className='container mx-auto px-4 py-4 flex justify-between items-center'>
          <Link to='/' className='flex items-center gap-3'><div className='w-10 h-10 bg-[#6A5ACD] text-white rounded flex items-center justify-center font-bold'>U</div><h1 className='text-xl font-semibold'>UPCHESS</h1></Link>
          <nav className='flex gap-3'>
            <Link to='/play' className='px-3 py-2 rounded hover:bg-gray-100'>Play</Link>
            <Link to='/local' className='px-3 py-2 rounded hover:bg-gray-100'>Hotseat</Link>
            <Link to='/ai' className='px-3 py-2 rounded hover:bg-gray-100'>Play vs AI</Link>
            <Link to='/kids' className='px-3 py-2 rounded hover:bg-gray-100'>Kids</Link>
            <Link to='/puzzles' className='px-3 py-2 rounded hover:bg-gray-100'>Puzzles</Link>
            <Link to='/analysis' className='px-3 py-2 rounded hover:bg-gray-100'>Analysis</Link>
          </nav>
        </div>
      </header>

      <main className='container mx-auto p-4'>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/play' element={<Play/>} />
          <Route path='/local' element={<Local/>} />
          <Route path='/ai' element={<AI/>} />
          <Route path='/kids' element={<Kids/>} />
          <Route path='/puzzles' element={<Puzzles/>} />
          <Route path='/analysis' element={<Analysis/>} />
          <Route path='*' element={<NotFound/>} />
        </Routes>
      </main>

      <footer className='text-center py-6 text-sm text-gray-500'>© UPCHESS</footer>
    </div>
  )
}
