"use client";
import { useState } from "react";

// Step 3: TypeScript Interface [cite: 2026-01-12]
interface GitHubUser {
  login: string;
  avatar_url: string;
  name: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
}

export default function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState<GitHubUser | null>(null);

  const fetchUser = async () => {
    if (!username) return;
    const res = await fetch(`https://api.github.com/users/${username}`);
    const data = await res.json();
    if (res.ok) {
      setUser(data);
    } else {
      alert("User not found!");
      setUser(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center p-10 text-white">
      <h1 className="text-4xl font-bold mb-8">GitHub Finder</h1>

      <div className="flex w-full max-w-md mb-10">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="flex-1 p-3 rounded-l-lg bg-slate-800 border-2 border-slate-700 outline-none focus:border-blue-500"
          placeholder="Enter username..."
        />
        <button onClick={fetchUser} className="bg-blue-600 px-6 py-3 rounded-r-lg font-bold">
          Search
        </button>
      </div>

    
      {user && (
        <div className="bg-slate-800 p-6 rounded-xl shadow-2xl w-full max-w-md border border-slate-700">
          <div className="flex items-center gap-4">
            <img src={user.avatar_url} className="w-20 h-20 rounded-full border-2 border-blue-500" alt="avatar" />
            <div>
              <h2 className="text-2xl font-bold">{user.name || user.login}</h2>
              <p className="text-blue-400">@{user.login}</p>
            </div>
          </div>

          {user.bio && <p className="mt-4 text-slate-300 italic">{user.bio}</p>}

          <div className="flex justify-between mt-6 pt-6 border-t border-slate-700 text-center">
            <div>
              <p className="text-slate-400 text-sm">Repos</p>
              <p className="font-bold text-xl">{user.public_repos}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Followers</p>
              <p className="font-bold text-xl">{user.followers}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Following</p>
              <p className="font-bold text-xl">{user.following}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
