export async function generateSong(topic: string): Promise<{ title: string; audioUrl: string; lyrics: string }> {
  await new Promise(r => setTimeout(r, 1200))
  const title = `The ${topic.charAt(0).toUpperCase() + topic.slice(1)} Song`
  return {
    title,
    audioUrl: '/sample.mp3',
    lyrics: `${title}!\n\n${topic} are fun to see,\nSing along and count with me!\n1, 2, 3 — happy as can be!`,
  }
}

export async function getSongs() {
  // stub for GET /songs
}
export async function getLessons() {
  // stub for GET /lessons
}
export async function getCards() {
  // stub for GET /cards
}
