import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

export default function Play(){
  const [link, setLink] = useState('')
  const [time, setTime] = useState(5)
  const [rated, setRated] = useState(false)
  const [color, setColor] = useState('random')

  function createRoom(){
    const id = uuidv4().slice(0,8)
    localStorage.setItem('upchess_room_'+id, JSON.stringify({ time, rated, color }))
    const url = window.location.origin + '/play/room/' + id
    setLink(url)
  }

  return (
    <div className='max-w-3xl mx-auto'>
      <h2 className='text-xl font-semibold mb-4'>Create a new game (invite link)</h2>
      <div className='bg-white p-4 rounded shadow'>
        <label className='block mb-2'>Time control (minutes)</label>
        <input type='number' value={time} onChange={e=>setTime(+e.target.value)} className='border p-2 rounded w-24' />
        <div className='mt-3 flex gap-3 items-center'>
          <label className='flex items-center gap-2'><input type='checkbox' checked={rated} onChange={e=>setRated(e.target.checked)} /> Rated</label>
          <label className='flex items-center gap-2'>Color:
            <select value={color} onChange={e=>setColor(e.target.value)} className='ml-2 border p-1 rounded'>
              <option value='random'>Random</option>
              <option value='white'>White</option>
              <option value='black'>Black</option>
            </select>
          </label>
        </div>
        <div className='mt-4'>
          <button onClick={createRoom} className='px-4 py-2 bg-[#6A5ACD] text-white rounded'>Create Invite Link</button>
        </div>
        {link && <div className='mt-3'><label>Share this link:</label><input className='w-full p-2 border rounded' value={link} readOnly /></div>}
      </div>
    </div>
  )
}
