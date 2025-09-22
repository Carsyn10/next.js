'use client';
import { useParams } from 'next/navigation';
import { getTrackById } from '../../../data';

export default function TrackDetails() {
  const { id } = useParams();
  const track = getTrackById(id);

  if (!track) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-red-500">Track not found</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white rounded-3xl shadow-xl p-10 w-full max-w-lg">
        <h1 className="text-4xl font-bold mb-6 text-center text-gray-900">
          {track.title}
        </h1>

        <div className="space-y-4 text-lg text-gray-800">
          <p>
            <span className="font-semibold">Artist:</span> {track.artist}
          </p>
          <p>
            <span className="font-semibold">Release Date:</span> {track.releaseDate}
          </p>
          <p>
            <span className="font-semibold">Genre:</span> {track.genre}
          </p>
          <p>
            <span className="font-semibold">Status:</span> {track.status}
          </p>
        </div>
      </div>
    </div>
  );
}
