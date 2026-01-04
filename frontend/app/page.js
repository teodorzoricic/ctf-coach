"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [tab, setTab] = useState("challenges");

  const [challenges, setChallenges] = useState([]);
  const [active, setActive] = useState(null);

  const [flag, setFlag] = useState("");
  const [result, setResult] = useState("");

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // 🏆 SCORE + SOLVED
  const [score, setScore] = useState(0);
  const [solved, setSolved] = useState([]);

  // LOAD CHALLENGES
  useEffect(() => {
    async function load() {
      const res = await fetch("http://127.0.0.1:8000/challenges");
      const data = await res.json();

      setChallenges(data);
      setActive(data[0]);
    }

    load();
  }, []);

  // SUBMIT FLAG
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

    // 🏆 UPDATE SCORE
    if (data.score !== undefined) {
      setScore(data.score);
    }

    // 🟢 MARK SOLVED
    if (data.message === "Correct!") {
      setSolved((prev) => [...prev, active.id]);
    }
  }

  // SEND AI MESSAGE
  async function sendMessage() {
    if (!input.trim()) return;

    const userMessage = input;

    const res = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
  message: userMessage,
  challenge_id: active.id
}),
    });

    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
      { role: "assistant", content: data.response },
    ]);

    setInput("");
  }

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono">

      {/* TOP BAR */}
      <div className="border-b border-green-700 p-3 flex gap-4 items-center">

        <button
          onClick={() => setTab("challenges")}
          className={tab === "challenges" ? "text-green-300" : ""}
        >
          Challenges
        </button>

        <button
          onClick={() => setTab("ai")}
          className={tab === "ai" ? "text-green-300" : ""}
        >
          AI Coach
        </button>

        {/* 🏆 SCORE UI */}
        <div className="ml-auto text-green-300">
          Score: {score}
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="flex">

        {/* LEFT SIDEBAR */}
        {tab === "challenges" && (
          <div className="w-1/4 border-r border-green-700 p-4">
            <h1 className="text-xl mb-4 text-green-300">
              CTF COACH
            </h1>

            {challenges.map((c) => (
              <div
                key={c.id}
                onClick={() => setActive(c)}
                className={`cursor-pointer p-2 hover:bg-green-900 flex justify-between ${
                  active?.id === c.id ? "bg-green-900" : ""
                }`}
              >
                <span>
                  [{c.difficulty}] {c.title}
                </span>

                {/* 🟢 SOLVED CHECK */}
                {solved.includes(c.id) && (
                  <span className="text-green-300">✔</span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* CONTENT AREA */}
        <div className="flex-1 p-8">

          {/* CHALLENGES TAB */}
          {tab === "challenges" && active && (
            <>
              <h2 className="text-2xl text-green-300">
                {active.title}
              </h2>

              <p className="mt-4 text-green-200">
                {active.description}
              </p>

              <div className="mt-6 border border-green-700 p-4">

                <h3 className="text-green-300 mb-2">
                  Submit Flag
                </h3>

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
                  <p className="mt-3 text-yellow-300">
                    {result}
                  </p>
                )}
              </div>
            </>
          )}

          {/* AI COACH TAB */}
          {tab === "ai" && (
            <div>
              <h2 className="text-2xl text-green-300">
                AI Coach
              </h2>

              <div className="mt-4 h-96 overflow-y-auto border border-green-700 p-3">
                {messages.map((m, i) => (
                  <div key={i} className="mb-2">
                    <span className="text-green-300">
                      {m.role === "user" ? "You: " : "Coach: "}
                    </span>
                    {m.content}
                  </div>
                ))}
              </div>

              <div className="flex mt-3">
                <input
                  className="flex-1 p-2 bg-black border border-green-600"
                  placeholder="Ask for help..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />

                <button
                  onClick={sendMessage}
                  className="ml-2 px-4 border border-green-500"
                >
                  Send
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}