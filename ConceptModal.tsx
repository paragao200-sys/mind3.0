import { useState } from 'react'

export function AITeacher() {
  const [prompt, setPrompt] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)

  const askAI = async () => {
    if (!prompt) return

    try {
      setLoading(true)

      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4.1-mini',
          messages: [
            {
              role: 'system',
              content:
                'Você é um professor senior de programação que ensina de forma moderna e prática.',
            },
            {
              role: 'user',
              content: prompt,
            },
          ],
        }),
      })

      const data = await res.json()

      setResponse(data.choices?.[0]?.message?.content || 'Sem resposta')
    } catch (error) {
      setResponse('Erro ao conectar IA')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 shadow-xl">
      <h2 className="text-2xl font-bold mb-4">IA Professora</h2>

      <textarea
        className="w-full h-40 bg-zinc-950 border border-zinc-700 rounded-xl p-4 text-white"
        placeholder="Pergunte algo sobre programação..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button
        onClick={askAI}
        className="mt-4 bg-violet-600 hover:bg-violet-500 px-6 py-3 rounded-xl font-semibold transition"
      >
        {loading ? 'Pensando...' : 'Perguntar à IA'}
      </button>

      {response && (
        <div className="mt-6 bg-zinc-950 p-4 rounded-xl border border-zinc-800 whitespace-pre-wrap">
          {response}
        </div>
      )}
    </div>
  )
}
