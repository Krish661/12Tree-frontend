import { useMemo } from 'react'

export type Song = {
  id: string
  title: string
  emoji: string
  duration: string
  audioUrl: string
  lyrics?: string
}

export function useSongs() {
  // Placeholder library; replace with GET /songs later
  const demo = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  const songs: Song[] = useMemo(() => [
    { id: 's1', title: 'Counting to 10', emoji: '🔢', duration: '2 minutes', audioUrl: demo, lyrics: 'One, two, three...'},
    { id: 's2', title: 'Brush Your Teeth', emoji: '🪥', duration: '2 minutes', audioUrl: demo, lyrics: 'Brush up and down...'},
    { id: 's3', title: 'Sharing Toys', emoji: '🤝', duration: '2 minutes', audioUrl: demo, lyrics: 'We can share...'},
  ], [])
  return { songs }
}
