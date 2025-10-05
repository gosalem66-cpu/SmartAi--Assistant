import React, {useState} from 'react'
import Home from './Home'
import Chat from './Chat'

export default function App(){
  const [page, setPage] = useState('home') // 'home' or 'chat'
  const [persona, setPersona] = useState('مساعد عام')

  return (
    <div>
      {page === 'home' ? (
        <Home onStart={(p)=>{ setPersona(p); setPage('chat') }} />
      ) : (
        <Chat persona={persona} onBack={()=>setPage('home')} />
      )}
    </div>
  )
}
