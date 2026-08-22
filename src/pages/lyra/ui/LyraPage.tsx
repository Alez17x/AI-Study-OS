import { useState, type FormEvent } from 'react'
import { Card } from '@/shared/ui/card'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { useAuth } from '@/features/auth'
import { apiLyraChat, ApiError } from '@/shared/api'
import { useDocumentTitle } from '@/app/useDocumentTitle'

type Msg = { id: string; role: 'user' | 'lyra'; text: string }

export function LyraPage() {
  useDocumentTitle('Lyra')
  const { user } = useAuth()
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 'm0',
      role: 'lyra',
      text: 'Hola, soy Lyra. Puedo usar el contexto de tus materias y tareas en NuwelTash. Pregúntame por pendientes, progreso o por Xyron (núcleo premium).',
    },
  ])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const text = input.trim()
    if (!text || sending) return
    const userMsg: Msg = { id: `u_${Date.now()}`, role: 'user', text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setSending(true)
    try {
      const { reply } = await apiLyraChat(text)
      setMessages((prev) => [...prev, { id: `l_${Date.now()}`, role: 'lyra', text: reply }])
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : 'No pude responder. Revisa que la API esté activa.'
      setMessages((prev) => [...prev, { id: `e_${Date.now()}`, role: 'lyra', text: msg }])
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-4 h-[calc(100vh-8rem)]">
      <p className="text-slate-500 text-sm m-0 shrink-0">
        Lyra · contexto académico del servidor
        {user?.plan === 'xyron' ? ' · plan Xyron' : ' · plan gratuito (Xyron próximamente)'}
      </p>
      <Card className="flex-1 overflow-y-auto flex flex-col gap-3" padding="md">
        {messages.map((m) => (
          <div
            key={m.id}
            className={[
              'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap',
              m.role === 'user'
                ? 'self-end bg-sky-400 text-[#0a0d14]'
                : 'self-start bg-white/[0.05] text-slate-200 border border-white/[0.06]',
            ].join(' ')}
          >
            {m.text}
          </div>
        ))}
      </Card>
      <form onSubmit={onSubmit} className="flex gap-2 shrink-0">
        <Input
          name="lyra-message"
          placeholder="Escribe a Lyra…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="Mensaje para Lyra"
          disabled={sending}
        />
        <Button type="submit" className="shrink-0" disabled={sending || !input.trim()}>
          {sending ? '…' : 'Enviar'}
        </Button>
      </form>
    </div>
  )
}
