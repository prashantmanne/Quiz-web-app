"use client";
import { use, useEffect, useState } from "react";
import { Data } from "@/Component/data";
import ProgressBar from "@ramonak/react-progress-bar";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import QRCode from "react-qr-code";

export default function Quiz({ params }) {
  const { language, level } = use(params);

  const [questions, setQuestions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [current, setCurrent] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [username, setUsername] = useState("");
  const [history, setHistory] = useState([]);

  // ⭐ NEW leaderboard state
  const [leaderboard, setLeaderboard] = useState([]);

  const shuffleArray = (arr) => arr.sort(() => Math.random() - 0.5);

  useEffect(() => {
    const savedName = localStorage.getItem("Username");
    if (savedName) setUsername(savedName);

    const savedLeaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
    setLeaderboard(savedLeaderboard);

    const lastUser = localStorage.getItem("lastUser");
    if (savedName !== lastUser) {
      localStorage.removeItem("quizState");
      localStorage.setItem("lastUser", savedName);
    }

    const saved = JSON.parse(localStorage.getItem("quizState"));
    const savedHistory = JSON.parse(localStorage.getItem("quizHistory"));
    if (savedHistory) setHistory(savedHistory);

    if (saved) {
      setQuestions(saved.questions);
      setScore(saved.score);
      setCurrent(saved.current);
      setFinished(saved.finished);
      return;
    }

    const filtered = Data.filter(
      (q) =>
        q.difficulty.toLowerCase() === level.toLowerCase() &&
        q.category.toLowerCase() === language.toLowerCase()
    );

    const randomTen = shuffleArray(filtered).slice(0, 10);
    setQuestions(randomTen);
  }, [language, level]);

  useEffect(() => {
    if (questions.length > 0) {
      localStorage.setItem(
        "quizState",
        JSON.stringify({
          questions,
          score,
          current,
          finished,
        })
      );
    }

    localStorage.setItem("quizHistory", JSON.stringify(history));
  }, [questions, score, current, finished, history]);

 
  useEffect(() => {
    if (finished && username) {
      let stored = JSON.parse(localStorage.getItem("leaderboard")) || [];

      const existingIndex = stored.findIndex((item) => item.name === username);

      if (existingIndex !== -1) {
        stored[existingIndex].score = Math.max(stored[existingIndex].score, score);
        stored[existingIndex].time = Date.now();
      } else {
        stored.push({
          name: username,
          score: score,
          time: Date.now(),
        });
      }

      stored.sort((a, b) => b.score - a.score);

      localStorage.setItem("leaderboard", JSON.stringify(stored));

     
      setLeaderboard(stored);
    }
  }, [finished]);

  const handleSelect = (option) => {
    setSelected(option);
    setShowAnswer(true);

    const isCorrect = option === questions[current].answer;
    if (isCorrect) setScore((prev) => prev + 1);

    const newEntry = {
      question: questions[current].question,
      selectedAnswer: option,
      correctAnswer: questions[current].answer,
      isCorrect,
      currentScore: isCorrect ? score + 1 : score,
    };

    setHistory((prev) => [...prev, newEntry]);

    setTimeout(() => {
      setSelected(null);
      setShowAnswer(false);

      if (current === questions.length - 1) {
        setFinished(true);
      } else {
        setCurrent((prev) => prev + 1);
      }
    }, 1200);
  };

  if (finished) {
    const percentage = (score / questions.length) * 100;

    leaderboard.forEach((item, index) => {
      item.rank = index + 1;
    });

    const qrData = JSON.stringify({
      name: username,
      score,
      answers: history,
    });

    return (
      <div className="p-10 text-center text-xl flex items-center flex-col">
        <h2 className="font-bold text-3xl mb-4 text-black">
          {username}, your quiz is finished!
        </h2>

        <div className="w-40 h-40 flex items-center justify-center">
          <CircularProgressbar
            value={percentage}
            styles={buildStyles({
              textColor: "#000",
              pathColor: "#10b981",
              trailColor: "#d1d5db",
              textSize: "16px",
            })}
          />
        </div>

        <p className="text-2xl text-black mt-4">
          Your Score: {score} / {questions.length}
        </p>

        <h2 className="font-bold text-2xl mt-8 mb-3 text-black">Leaderboard</h2>
      <div style={{ overflowX: "auto", width: "100%" }}>
        <table
          border={2}
          style={{
            border: "1px solid black",
            color: "white",
            width: "1000px",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "white", color: "black" }}>
               <th style={{ padding: "8px 16px", border: "1px solid black" }}>
                Time
              </th>
              <th style={{ padding: "8px 16px", border: "1px solid black" }}>
                Rank
              </th>
              <th style={{ padding: "8px 16px", border: "1px solid black" }}>
                Name
              </th>
              <th style={{ padding: "8px 16px", border: "1px solid black" }}>
                Score
              </th>
             
            </tr>
          </thead>

          <tbody>
            {leaderboard.map((entry, i) => (
              <tr
                key={i}
                style={{
                  backgroundColor: "white",
                  color: "black",
                  textAlign: "center",
                }}
              >
                 <td style={{ padding: "8px 16px", border: "1px solid black" }}>
                  {entry.time}
                </td>
                <td style={{ padding: "8px 16px", border: "1px solid black" }}>
                  # {entry.rank}
                </td>
                <td style={{ padding: "8px 16px", border: "1px solid black" }}>
                  {entry.name}
                </td>
                <td style={{ padding: "8px 16px", border: "1px solid black" }}>
                  {entry.score}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>

        <h2 className="font-bold text-2xl mt-10 mb-4 text-black">
          Your Quiz QR Code
        </h2>

        <div className="bg-white p-4 rounded-lg">
          <QRCode value={qrData} size={180} />
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return <div className="p-10 text-center text-xl">No questions found</div>;
  }

  const question = questions[current];

  return (
    <div className="p-10 max-w-3xl mx-auto text-black">
      <h2 className="text-xl font-bold mb-4">
        Welcome, {username}! <br />
        {language.toUpperCase()} — {level.toUpperCase()}
      </h2>

      <h3 className="text-xl mb-6">{question.question}</h3>

      <div className="space-y-3">
        {question.array.map((option, i) => {
          let bg = "bg-white border";

          if (showAnswer) {
            if (option === question.answer) bg = "bg-green-200";
            else if (option === selected) bg = "bg-red-200";
          } else if (selected === option) {
            bg = "bg-blue-500 text-white";
          }

          return (
            <button
              key={i}
              disabled={showAnswer}
              onClick={() => handleSelect(option)}
              className={`w-full p-4 border rounded-lg text-left ${bg}`}
            >
              {option}
            </button>
          );
        })}

        <ProgressBar
          completed={((current + 1) / questions.length) * 100}
          bgColor="#000"
          height="15px"
          baseBgColor="#e5e5e5"
          isLabelVisible={false}
        />
      </div>
    </div>
  );
}
