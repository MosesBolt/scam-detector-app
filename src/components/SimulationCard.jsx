import React from "react";

export default function SimulationCard({ question, onAnswer }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg transform hover:scale-105 transition duration-300">
      {question.image && <img src={question.image} alt="" className="w-full h-40 object-cover rounded mb-4 animate-pulse" />}
      <h2 className="text-xl font-semibold mb-3 animate-bounce">{question.title}</h2>
      <div
        className="bg-gray-100 p-4 mb-4 border rounded text-sm cursor-text"
        dangerouslySetInnerHTML={{ __html: question.content }}
        onClick={e => {
          if (e.target.dataset.fake === "login") question.onFakeClick();
        }}
      />
      <div className="flex flex-col gap-3">
        {question.options.map((opt,i) => (
          <button
            key={i}
            onClick={()=>onAnswer(i)}
            className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 active:scale-95 transition"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
