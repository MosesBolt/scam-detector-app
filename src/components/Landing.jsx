import React from "react";
export default function Landing({ onStart, onChat }) {
  return (
    <div className="p-8 bg-gray-800 text-white rounded-xl shadow-xl text-center space-y-4">
      <h1 className="text-4xl font-bold animate-fade-in-down">Scam Detector Game</h1>
      <p>Spot scams, earn XP, chat AI-style!</p>
      <div className="space-x-4">
        <button onClick={onStart} className="bg-blue-500 px-6 py-3 rounded">Start</button>
        <button onClick={onChat} className="bg-green-500 px-6 py-3 rounded">Chat Room Test</button>
      </div>
    </div>
  );
}
