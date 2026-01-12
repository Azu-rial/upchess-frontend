import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className='max-w-4xl mx-auto'>
      <section className='bg-white rounded-2xl shadow-md p-8 mb-6'>
        <h2 className='text-2xl font-semibold mb-2'>Welcome to UPCHESS</h2>
        <p className='text-gray-600 mb-4'>Play locally, train against AI, solve puzzles, and analyze your games — all in your browser.</p>
        <div className='flex gap-3'>
          <Link to='/play' className='px-5 py-3 bg-[#6A5ACD] text-white rounded-lg'>Create Game</Link>
          <Link to='/local' className='px-5 py-3 border rounded-lg'>Hotseat</Link>
        </div>
      </section>
      <section className='grid md:grid-cols-3 gap-4'>
        <div className='bg-white p-6 rounded-lg shadow'>
          <h3 className='font-semibold mb-2'>Play vs AI</h3>
          <p className='text-sm text-gray-600'>Choose difficulty and play instantly.</p>
        </div>
        <div className='bg-white p-6 rounded-lg shadow'>
          <h3 className='font-semibold mb-2'>Kids Zone</h3>
          <p className='text-sm text-gray-600'>Adaptive AI and simplified mode for beginners.</p>
        </div>
        <div className='bg-white p-6 rounded-lg shadow'>
          <h3 className='font-semibold mb-2'>Analysis</h3>
          <p className='text-sm text-gray-600'>Analyze positions with the built-in engine.</p>
        </div>
      </section>
    </div>
  )
}
