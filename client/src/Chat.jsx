import React, { useState, useEffect, useRef } from 'react'
import { User, Bot, Moon, Sun } from 'lucide-react'

export default function Chat({persona, onBack}){
  const [messages, setMessages] = useState(() => {
    const s = localStorage.getItem('smartai_chat')
    return s ? JSON.parse(s) : [
      { role: 'system', content: `أنت ${persona}، أجب بلغة المستخدم وبأسلوب ودّي.` },
      { role: 'assistant', content: 'أهلًا! ماذا تريد أن أفعل اليوم؟' }
    ]
  })
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [dark, setDark] = useState(false)
  const [model, setModel] = useState('gpt-4o')
  const messagesEndRef = useRef(null)

  useEffect(()=> {
    localStorage.setItem('smartai_chat', JSON.stringify(messages))
  }, [messages])

  const scrollToBottom = ()=> messagesEndRef.current?.scrollIntoView({behavior:'smooth'})

  const send = async (e)=>{
    e?.preventDefault()
    if(!input.trim()) return
    const u = { role:'user', content: input }
    const newMsgs = [...messages, u]
    setMessages(newMsgs)
    setInput('')
    setLoading(true)
    scrollToBottom()
    try{
      const res = await fetch('/api/chat',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ model, messages: newMsgs, persona })
      })
      if(!res.ok) throw new Error('server')
      const data = await res.json()
      const bot = { role:'assistant', content: data.reply }
      setMessages(m=>[...m, bot])
      scrollToBottom()
    }catch(err){
      console.error(err)
      setMessages(m=>[...m, {role:'assistant', content:'⚠️ حدث خطأ. حاول لاحقًا.'}])
    }finally{
      setLoading(false)
    }
  }

  const clear = ()=>{
    const sys = { role:'system', content: `أنت ${persona}، أجب بلغة المستخدم وبأسلوب ودّي.` }
    setMessages([sys])
    localStorage.removeItem('smartai_chat')
  }

  return (
    <div className={dark ? 'min-h-screen bg-gray-900 text-white p-4' : 'min-h-screen bg-white text-black p-4'}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="text-sm px-3 py-2 border rounded">الصفحة الرئيسية</button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-yellow-400 flex items-center justify-center text-white font-bold">SA</div>
            <div>
              <div className="font-bold text-lg">SmartAi — {persona}</div>
              <div className="text-sm text-gray-500">دردشة تفاعلية مع حفظ المحادثات ودعم الوضع الليلي.</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select value={model} onChange={(e)=>setModel(e.target.value)} className="border rounded px-2 py-1 text-sm bg-transparent">
              <option value="gpt-4o">gpt-4o</option>
              <option value="gpt-4o-mini">gpt-4o-mini</option>
              <option value="local-model">مزود خارجي</option>
            </select>
            <button onClick={()=>setDark(!dark)} className="p-2 rounded border">{dark ? <Sun size={16}/> : <Moon size={16}/>}</button>
            <button onClick={clear} className="px-3 py-1 border rounded text-sm">مسح</button>
          </div>
        </div>

        <div className="bg-transparent rounded shadow-inner p-4" style={{height:'60vh', overflow:'auto'}} id="chat-area">
          <div className="flex flex-col gap-4">
            {messages.slice(1).map((m,i)=>(
              <div key={i} className={`flex ${m.role==='user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`${m.role==='user' ? 'bg-sky-50 text-right' : 'bg-gray-100 text-right'} p-3 rounded-lg max-w-[80%]`}>
                  <div className="whitespace-pre-wrap">{m.content}</div>
                  <div className="text-xs opacity-60 mt-1">{m.role==='user' ? 'أنت' : persona}</div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <form onSubmit={send} className="mt-4 flex gap-3 items-center">
          <input value={input} onChange={(e)=>setInput(e.target.value)} placeholder="اكتب رسالتك..." className="flex-1 border rounded-full px-4 py-2 bg-transparent" />
          <button type="submit" disabled={loading} className="px-4 py-2 bg-sky-600 text-white rounded-full">{loading ? 'جارِ...' : 'إرسال'}</button>
        </form>
      </div>
    </div>
  )
}
