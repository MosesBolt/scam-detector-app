import React, { useState } from "react";
import Confetti from "react-confetti";
import Landing from "./components/Landing";
import SimulationCard from "./components/SimulationCard";
import FaeLogin from "./components/FaeLogin";
import ScoreScreen from "./components/ScoreScreen";
import ChatRoom from "./components/ChatRoom";
import { questions } from "./data/questions";

// Sounds
const correctSnd = new Audio("https://freesound.org/data/previews/331/331912_3248244-lq.mp3");
const wrongSnd = new Audio("https://freesound.org/data/previews/331/331913_3248244-lq.mp3");

export default function App() {
  const [started, setStarted] = useState(false);
  const [chatMode, setChatMode] = useState(false);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [feedback, setFeedback] = useState(false);
  const [corr, setCorr] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [leaderboard, setLeaderboard] = useState(
    () => JSON.parse(localStorage.getItem("lb")) || []
  );

  const start = () => {
    setStarted(true);
    setChatMode(false);
    setIndex(0);
    setScore(0);
    setXp(0);
    setShowScore(false);
    setFeedback(false);
    setShowLogin(false);
  };

  const handleAns = (sel) => {
    const correct = sel === questions[index].correctAnswerIndex;
    if (correct) {
      correctSnd.play();
      setScore((s) => s + 1);
      setXp((x) => x + 10);
      setCorr(true);
    } else {
      wrongSnd.play();
      setXp((x) => x + 2);
      setCorr(false);
    }
    setFeedback(true);
  };

  const nextQ = () => {
    const ni = index + 1;
    setFeedback(false);
    if (ni < questions.length) {
      setIndex(ni);
    } else {
      setShowScore(true);
      const entry = { name: "You", xp };
      const newLb = [...leaderboard, entry]
        .sort((a, b) => b.xp - a.xp)
        .slice(0, 5);
      setLeaderboard(newLb);
      localStorage.setItem("lb", JSON.stringify(newLb));
    }
  };

  const curr = {
    ...questions[index],
    onFakeClick: () => setShowLogin(true),
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4">
      {showScore && score === questions.length && <Confetti />}
      <div className="w-full max-w-xl">
        {chatMode ? (
          <ChatRoom onExit={() => setChatMode(false)} />
        ) : !started ? (
          <Landing onStart={start} onChat={() => setChatMode(true)} />
        ) : showLogin ? (
          <FaeLogin onExit={() => setShowLogin(false)} />
        ) : showScore ? (
          <ScoreScreen
            score={score}
            total={questions.length}
            resetGame={start}
            xp={xp}
            leaderboard={leaderboard}
          />
        ) : feedback ? (
          <div className={`bg-gray-800 p-6 rounded-lg shadow-lg ${corr ? "border-green-500" : "border-red-500"} border`}>
            <h2 className="text-xl font-bold mb-2">
              {corr ? "✅ Correct" : "❌ Incorrect"}
            </h2>
            <p>{questions[index].explanation}</p>
            <button onClick={nextQ} className="mt-4 bg-blue-500 px-4 py-2 rounded">
              Next
            </button>
          </div>
        ) : (
          <SimulationCard question={curr} onAnswer={handleAns} />
        )}
      </div>
      {started && !showScore && !chatMode && (
        <p className="mt-4 text-sm">XP: {xp}</p>
      )}
    </div>
  );
}
