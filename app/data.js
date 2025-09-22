// data.js
export const tracksData = [
  { id: 1, title: 'Song A', artist: 'Artist 1', releaseDate: '01-01-2023', genre: 'Pop', status: 'Published' },
  { id: 2, title: 'Song B', artist: 'Artist 2', releaseDate: '15-03-2023', genre: 'Rock', status: 'Draft' },
  { id: 3, title: 'Song C', artist: 'Artist 3', releaseDate: '10-05-2023', genre: 'Jazz', status: 'Published' },
];

export function getTracks() {
  return tracksData;
}

export function getTrackById(id) {
  return tracksData.find((t) => t.id === parseInt(id));
}

export function addTrack(track) {
  track.id = tracksData.length + 1;
  tracksData.push(track);
}
