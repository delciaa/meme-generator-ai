import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { prompt, style } = await req.json()

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ caption: 'Missing OpenAI API key.' })
    }

    if (!prompt) {
      return NextResponse.json({ caption: 'Please enter a meme idea first.' })
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content:
              'You are a witty meme caption generator. Keep captions short, funny, and meme-like. Respond only with the caption text.',
          },
          {
            role: 'user',
            content: `Prompt: ${prompt}\nStyle: ${style}`,
          },
        ],
        temperature: 0.9,
      }),
    })

    const data = await response.json()
    console.log('🧠 OpenAI response:', JSON.stringify(data, null, 2))

    const caption =
      data?.choices?.[0]?.message?.content?.trim() ||
      'No caption generated.'

    return NextResponse.json({ caption })
  } catch (error) {
    console.error('❌ Server error:', error)
    return NextResponse.json({ caption: 'Something went wrong 😅' })
  }
}
