"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [challenges, setChallenges] = useState([]);
  const [active, setActive] = useState(null);

  const [flag, setFlag] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    async function load() {
      const res = await fetch("http://127.0.0.1:8000/challenges");
      const data = await res.json();

      setChallenges(data);
      setActive(data[0]);
    }

    load();
  }, []);

  async function submitFlag() {
    const res = await fetch("http://127.0.0.1:8000/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        challenge_id: active.id,
        flag: flag,
      }),
    });

    const data = await res.json();
    setResult(data.message);
  }

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono">

      <div className="border-b border-green-700 p-3">
        <h1 className="text-xl text-green-300">CTF COACH</h1>
      </div>

      <div className="flex">
        <div className="w-1/4 border-r border-green-700 p-4">
          {challenges.map((c) => (
            <div
              key={c.id}
              onClick={() => setActive(c)}
              className={`cursor-pointer p-2 hover:bg-green-900 ${
                active?.id === c.id ? "bg-green-900" : ""
              }`}
            >
              [{c.difficulty}] {c.title}
            </div>
          ))}
        </div>

        <div className="flex-1 p-8">
          {active && (
            <>
              <h2 className="text-2xl text-green-300">{active.title}</h2>
              <p className="mt-4 text-green-200">{active.description}</p>

              <div className="mt-6 border border-green-700 p-4">
                <h3 className="text-green-300 mb-2">Submit Flag</h3>
                <input
                  className="w-full p-2 bg-black border border-green-600"
                  placeholder="flag{...}"
                  value={flag}
                  onChange={(e) => setFlag(e.target.value)}
                />
                <button
                  onClick={submitFlag}
                  className="mt-3 px-4 py-2 border border-green-500 hover:bg-green-800"
                >
                  Submit
                </button>
                {result && (
                  <p className="mt-3 text-yellow-300">{result}</p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
