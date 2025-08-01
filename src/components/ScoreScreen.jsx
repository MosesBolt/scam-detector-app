import React from "react";

export default function ScoreScreen({ score, total, resetGame, xp, leaderboard }) {
  const percent = Math.round((score/total)*100);
  return (
    <div className="bg-gray-800 text-white p-6 rounded-xl shadow-xl text-center">
      <h1 className="text-3xl font-bold mb-2">Final Score</h1>
      <p>{score} / {total} ({percent}%)</p>
      <p className="mt-2">XP Earned: {xp}</p>
      <button onClick={resetGame} className="mt-4 bg-blue-500 px-6 py-2 rounded">Play Again</button>
      <div className="mt-6 text-left">
        <h2 className="text-xl font-semibold">Leaderboard</h2>
        <ol className="list-decimal space-y-1">
          {leaderboard.map((u,i)=>(
            <li key={i}>{u.name}: {u.xp} XP</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
