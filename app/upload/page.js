'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UploadPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [releaseDate, setReleaseDate] = useState('');
  const [genre, setGenre] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Get existing tracks from localStorage
    const savedTracks = JSON.parse(localStorage.getItem('tracks')) || [];

    // Create new track
    const newTrack = {
      id: Date.now(), // unique ID
      title,
      artist,
      releaseDate,
      genre,
      status: 'Uploaded',
    };

    // Add new track to existing tracks
    const updatedTracks = [...savedTracks, newTrack];

    // Save back to localStorage
    localStorage.setItem('tracks', JSON.stringify(updatedTracks));

    // Redirect to dashboard
    router.push('/dashboard');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl shadow-xl p-10 w-full max-w-lg"
      >
        <h1 className="text-4xl font-bold text-center mb-8">Upload Track</h1>

        <input
          type="text"
          placeholder="Track Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full mb-4 p-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
        />

        <input
          type="text"
          placeholder="Artist Name"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          required
          className="w-full mb-4 p-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
        />

        <input
          type="date"
          placeholder="Release Date"
          value={releaseDate}
          onChange={(e) => setReleaseDate(e.target.value)}
          required
          className="w-full mb-4 p-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
        />

        <input
          type="text"
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          required
          className="w-full mb-6 p-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-3xl font-semibold hover:bg-blue-700 transition text-lg"
        >
          Upload Track
        </button>
      </form>
    </div>
  );
}
