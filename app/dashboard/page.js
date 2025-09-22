'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getTracks } from '../../data'; // default mock tracks

export default function Dashboard() {
  const [tracks, setTracks] = useState([]);
  const [search, setSearch] = useState('');
  const [filteredTracks, setFilteredTracks] = useState([]);

  useEffect(() => {
    // First, check localStorage
    const storedTracks = JSON.parse(localStorage.getItem('tracks'));

    if (storedTracks && storedTracks.length > 0) {
      setTracks(storedTracks);
      setFilteredTracks(storedTracks);
    } else {
      // If no localStorage, use default tracks
      const defaultTracks = getTracks();
      setTracks(defaultTracks);
      setFilteredTracks(defaultTracks);
      // Save defaults to localStorage
      localStorage.setItem('tracks', JSON.stringify(defaultTracks));
    }
  }, []);

  useEffect(() => {
    const filtered = tracks.filter(
      (track) =>
        track.title.toLowerCase().includes(search.toLowerCase()) ||
        track.artist.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredTracks(filtered);
  }, [search, tracks]);

  // Remove track with confirmation
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this track?'
    );
    if (confirmDelete) {
      const updatedTracks = tracks.filter((track) => track.id !== id);
      setTracks(updatedTracks);
      setFilteredTracks(updatedTracks);
      localStorage.setItem('tracks', JSON.stringify(updatedTracks));
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4 sm:p-8">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl p-6 sm:p-8 max-h-screen overflow-auto">
        <div className="flex justify-between items-center mb-6 flex-wrap">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 sm:mb-0">
            Dashboard
          </h1>
        </div>

        {/* Search Bar */}
        <div className="mb-6 w-full max-w-md">
          <input
            type="text"
            placeholder="Search by title or artist..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
          />
        </div>

        {/* Table */}
        <div className="overflow-auto max-h-[60vh]">
          <table className="table-auto w-full text-gray-800">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="py-2 px-3 text-left text-lg">Title</th>
                <th className="py-2 px-3 text-left text-lg">Artist</th>
                <th className="py-2 px-3 text-left text-lg">Release Date</th>
                <th className="py-2 px-3 text-left text-lg">Status</th>
                <th className="py-2 px-3 text-left text-lg">Action</th>
                <th className="py-2 px-3 text-left text-lg">Delete</th>
              </tr>
            </thead>
            <tbody>
              {filteredTracks.map((track) => (
                <tr
                  key={track.id}
                  className="border-b border-gray-200 hover:bg-gray-50"
                >
                  <td className="py-2 px-3">{track.title}</td>
                  <td className="py-2 px-3">{track.artist}</td>
                  <td className="py-2 px-3">{track.releaseDate}</td>
                  <td className="py-2 px-3">{track.status}</td>
                  <td className="py-2 px-3">
                    <Link
                      href={`/track/${track.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </Link>
                  </td>
                  <td className="py-2 px-3">
                    <button
                      onClick={() => handleDelete(track.id)}
                      className="text-red-600 hover:text-red-800 font-bold text-xl"
                      title="Delete Track"
                    >
                      &times;
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Upload Track Button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={() => window.location.href = '/upload'}
            className="bg-blue-600 text-white py-4 px-10 rounded-3xl font-semibold text-lg hover:bg-blue-700 transition-shadow shadow-md"
          >
            Upload Track
          </button>
        </div>
      </div>
    </div>
  );
}
