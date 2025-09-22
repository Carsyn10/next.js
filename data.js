let tracks = [
  { id: 1, title: 'Song 1', artist: 'Artist 1', releaseDate: '2025-09-22', status: 'Released', genre: 'Pop' },
  { id: 2, title: 'Song 2', artist: 'Artist 2', releaseDate: '2025-09-20', status: 'Pending', genre: 'Rock' },
];

export function getTracks() {
  return tracks;
}

export function getTrackById(id) {
  return tracks.find((t) => t.id === Number(id));
}

export function addTrack(track) {
  const newTrack = { id: tracks.length + 1, ...track };
  tracks.push(newTrack);
}
