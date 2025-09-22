'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Remove validation: go to dashboard directly
    router.push('/dashboard');
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4" 
         style={{ background: 'linear-gradient(135deg, #f0f4f8 0%, #d9e2ec 100%)' }}>
      <div className="bg-white rounded-4xl shadow-2xl p-16 w-[450px] max-w-full">
        <h1 className="text-5xl font-bold text-center mb-10 text-gray-900">
          Music Distribution
        </h1>
        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="px-6 py-4 border border-gray-200 rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{ fontSize: '22px' }}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="px-6 py-4 border border-gray-200 rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{ fontSize: '22px' }}
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white py-4 rounded-3xl font-semibold hover:bg-blue-700 transition"
            style={{ fontSize: '22px' }}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
