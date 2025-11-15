import React, { useState } from 'react'
import FullScreenPlayer from '@components/FullScreenPlayer'
import Toast from '@components/Toast'
import { generateSong } from '@api/index'
import HillsWithTrees from '@components/decorations/HillsWithTrees'

export default function MusicMode() {
  const [topic, setTopic] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ title: string; audioUrl: string; lyrics: string } | null>(null)
  const [showFullScreen, setShowFullScreen] = useState(false)
  const [showAddToLibrary, setShowAddToLibrary] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  const onPlay = async () => {
    if (!topic.trim()) return
    setLoading(true)
    setResult(null)
    setShowAddToLibrary(false)
    const r = await generateSong(topic)
    setResult(r)
    setLoading(false)
    setShowFullScreen(true) // Automatically open full-screen player
    setShowAddToLibrary(true) // Show add to library option
  }

  const handleAddToLibrary = () => {
    // In real app, this would save to a database/state management
    setToastMessage(`"${result?.title}" added to Your Songs!`)
    setShowToast(true)
    setShowAddToLibrary(false)
  }

  // Full-screen player view
  if (showFullScreen && result) {
    return (
      <div className="relative">
        <FullScreenPlayer
          songTitle={result.title}
          artist="12Tree Music"
          lyrics={result.lyrics}
          audioUrl={result.audioUrl}
          mode="music"
          onClose={() => {
            setShowFullScreen(false)
            setResult(null) // Reset result when closing
            setTopic('') // Clear topic input
            setShowAddToLibrary(false)
          }}
        />
        
        {/* Add to Library Button - Floating */}
        {showAddToLibrary && (
          <button
            onClick={handleAddToLibrary}
            className="fixed bottom-8 right-8 bg-white text-gray-800 font-bold 
                       py-4 px-6 rounded-2xl shadow-2xl hover:shadow-xl 
                       tap focus-ring transition-all flex items-center gap-2 z-50
                       border-2 border-lime">
            <span className="text-2xl">➕</span>
            <span>Add to Library</span>
          </button>
        )}
        
        {/* Toast Notification */}
        {showToast && (
          <Toast
            message={toastMessage}
            icon="🎵"
            onClose={() => setShowToast(false)}
          />
        )}
      </div>
    )
  }

  return (
    <div className="relative min-h-[600px]">
      <HillsWithTrees />
      
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <div className="grid gap-6">
          <input
            id="topic"
            className="focus-ring rounded-3xl px-6 py-5 border-none outline-none shadow-lg text-lg bg-white text-center placeholder:text-gray-400"
            placeholder="What songs do you want to create?"
            value={topic}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTopic(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onPlay()
              }
            }}
          />
          <button 
            className="tap focus-ring bg-pink text-white font-bold text-xl rounded-3xl py-5 px-12 shadow-lg mx-auto" 
            onClick={onPlay}
            disabled={loading || !topic.trim()}
          >
            ♫ Play ♫
          </button>
          {loading && (
            <div className="grid place-items-center text-lg text-gray-700">
              Growing your song tree… 🌱
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
