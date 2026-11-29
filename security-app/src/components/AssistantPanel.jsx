import { useEffect, useRef, useState } from 'react'
import { Send, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { sendMessage } from '@/services/assistant'
import { cn } from '@/lib/utils'

const suggestions = [
  'Bu haftanın olaylarını özetle',
  'Çevrimdışı cihazlar hangileri?',
  'Sözleşmem ne zaman bitiyor?',
]

export default function AssistantPanel({ open, onOpenChange }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Merhaba! Ben Küresel Güvenlik asistanıyım. Size nasıl yardımcı olabilirim?' },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const endRef = useRef(null)

  // Yeni mesaj gelince en alta kaydır
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function handleSend(text) {
    const trimmed = text.trim()
    if (!trimmed || loading) return
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }])
    setInput('')
    setLoading(true)
    const reply = await sendMessage(trimmed)
    setMessages((prev) => [...prev, { role: 'assistant', text: reply }])
    setLoading(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b">
          <SheetTitle className="flex items-center gap-2">
            <Sparkles className="size-4 text-primary" />
            Güvenlik Asistanı
          </SheetTitle>
          <SheetDescription>deneme: yanıtlar önceden hazırlanmıştır.</SheetDescription>
        </SheetHeader>

        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.map((m, i) => (
            <div key={i} className={cn('flex', m.role === 'user' && 'justify-end')}>
              <div
                className={cn(
                  'max-w-[85%] rounded-lg px-3 py-2 text-sm',
                  m.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground',
                )}
              >
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="w-fit rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
              Yazıyor...
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div className="space-y-3 border-t p-4">
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => handleSend(s)}
                className="rounded-full border px-3 py-1 text-xs transition-colors hover:bg-accent"
              >
                {s}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSend(input)
            }}
            className="flex gap-2"
          >
            <Input
              placeholder="Bir soru yazın..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <Button type="submit" size="icon" disabled={loading}>
              <Send className="size-4" />
            </Button>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  )
}