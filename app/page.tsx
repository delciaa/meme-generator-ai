'use client'

import { useState } from 'react'

export default function Home() {
  const [image, setImage] = useState<string | null>(null)
  const [style, setStyle] = useState('sarcastic')
  const [caption, setCaption] = useState('')
  const [loading, setLoading] = useState(false)
  const [generated, setGenerated] = useState(false)

  async function generateCaption() {
    if (!image) return alert('Please upload an image first!')
    setLoading(true)
    setCaption('')

    try {
      const res = await fetch('/api/generate-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: 'meme image', style }),
      })
      const data = await res.json()
      setCaption(data.caption)
      setGenerated(true)
    } catch (error) {
      setCaption('Error generating caption 😅')
    } finally {
      setLoading(false)
    }
  }

  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => setImage(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  function resetMeme() {
    setImage(null)
    setCaption('')
    setGenerated(false)
    setStyle('sarcastic')
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 flex flex-col items-center py-12 px-4">
      <h1 className="text-4xl font-bold mb-10">Enter image to create meme</h1>

      <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col md:flex-row gap-10 max-w-5xl w-full justify-center">
        {/* LEFT: Image & Caption */}
        <div className="flex flex-col items-center w-full md:w-1/2">
          {!image ? (
            <label className="border-2 border-dashed border-gray-300 rounded-lg w-full h-64 flex items-center justify-center cursor-pointer hover:border-blue-500 transition">
              <span className="text-gray-500">Click to upload an image</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          ) : (
            <div className="flex flex-col items-center w-full">
              <img
                src={image}
                alt="Uploaded meme"
                className="rounded-lg shadow-md w-full object-contain"
              />
              {caption && (
                <p className="mt-4 text-center text-2xl font-extrabold text-white bg-black px-4 py-2 rounded uppercase tracking-wide">
                  {caption}
                </p>
              )}
            </div>
          )}

          {generated && (
            <button
              onClick={resetMeme}
              className="mt-6 bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold shadow transition w-48 text-center"
            >
              Create Another Meme
            </button>
          )}
        </div>

        {/* RIGHT: Controls */}
        {!generated && (
          <div className="flex flex-col gap-6 w-full md:w-1/2">
            <h2 className="text-2xl font-bold">AI Meme Generator</h2>

            <div>
              <label className="block font-semibold mb-2">Style</label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full border border-gray-300 rounded-md p-3 text-gray-700 focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
              >
                <option value="sarcastic">Sarcastic</option>
                <option value="wholesome">Wholesome</option>
                <option value="punny">Punny</option>
                <option value="relatable">Relatable</option>
                <option value="dark humor">Dark Humor</option>
                <option value="motivational">Motivational</option>
                <option value="absurd">Absurd</option>
                <option value="office">Office Humor</option>
                <option value="student">Student Life</option>
              </select>
            </div>

            <button
              onClick={generateCaption}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-lg font-semibold shadow disabled:opacity-50"
            >
              {loading ? 'Generating...' : 'Generate Caption'}
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
