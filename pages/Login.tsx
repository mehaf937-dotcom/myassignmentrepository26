
import React, { useState } from 'react';

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Logged in as: ${email}`);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <div className="bg-white p-8 border rounded-xl shadow-sm">
        <h1 className="text-2xl font-bold mb-6 text-center text-teal-800">Login to Artisan Hub</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-1">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full border p-3 rounded-lg focus:outline-teal-600"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Password</label>
            <input 
              type="password" 
              required
              className="w-full border p-3 rounded-lg focus:outline-teal-600"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-teal-600 text-white py-3 rounded-lg font-bold hover:bg-teal-700 mt-6"
          >
            Sign In
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-500">
          Don't have an account? <button className="text-teal-600 font-bold underline">Register here</button>
        </p>
      </div>
    </div>
  );
};

export default Login;
