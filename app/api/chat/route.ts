import { NextRequest, NextResponse } from 'next/server'
import { buildSystemPrompt, GEMINI_API_URL, GEMINI_GENERATION_CONFIG } from '@/data/profile'

interface Message { role: string; content: string }

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) return NextResponse.json({ error: 'no_key' }, { status: 503 })

  let messages: Message[]
  try {
    const body = await req.json()
    messages = (body.messages as Message[])
      .slice(-10)
      .map((m) => ({ role: m.role, content: String(m.content).slice(0, 2000) }))
    if (!messages.length) throw new Error('empty')
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }))

  const res = await fetch(GEMINI_API_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': apiKey },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: buildSystemPrompt() }] },
      contents,
      generationConfig: GEMINI_GENERATION_CONFIG,
    }),
  })

  if (!res.ok) {
    return NextResponse.json(
      { error: res.status === 429 ? 'rate_limited' : 'upstream' },
      { status: res.status === 429 ? 429 : 502 }
    )
  }

  const data = await res.json()
  const reply = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim()
  return NextResponse.json({ reply: reply ?? "Sorry, I couldn't generate a response." })
}
