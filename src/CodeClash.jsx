import React, { useState, useEffect } from "react";
import "./CodeClash.css";
import Question1 from "./questions/Question1";
import Question2 from "./questions/Question2";
import Question3 from "./questions/Question3";

export default function CodeClash() {
  const questions = [Question1, Question2, Question3];

  const [quizStarted, setQuizStarted] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45 * 60); // 45 minutes
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Timer with sessionStorage persistence
  useEffect(() => {
    if (!quizStarted || quizCompleted) return;

    let startTime = sessionStorage.getItem("codeclash_start_time");
    if (!startTime) {
      startTime = Date.now();
      sessionStorage.setItem("codeclash_start_time", startTime);
    } else {
      startTime = parseInt(startTime, 10);
    }

    const totalTime = 45 * 60 * 1000;

    const updateTimer = () => {
      const elapsed = Date.now() - startTime;
      const remaining = totalTime - elapsed;
      if (remaining <= 0) {
        setTimeLeft(0);
        setQuizCompleted(true);
      } else {
        setTimeLeft(Math.floor(remaining / 1000));
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, [quizStarted, quizCompleted]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleStart = () => setQuizStarted(true);

  // Start screen
  if (!quizStarted) {
    return (
      <div className="full-screen-container">
        <div className="start-screen">
          <h1>Welcome to CodeClash!</h1>
          <p>3 Questions | 45 Minutes</p>
          <button className="start-btn" onClick={handleStart}>
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  // Completed screen
  if (quizCompleted) {
    return (
      <div className="full-screen-container">
        <div className="completed-screen">
          <h1>⏰ Time's up! Quiz Completed!</h1>
          <p>Well done! Submit your solutions from Turbo C.</p>
        </div>
      </div>
    );
  }

  // Quiz screen
  return (
    <div className="full-screen-container">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="event-name">CodeClash</div>

        <div className="question-selector">
          {questions.map((q, idx) => (
            <button
              key={idx}
              className={selectedQuestion === idx ? "active-question" : ""}
              onClick={() => setSelectedQuestion(idx)}
            >
              Q{idx + 1}
            </button>
          ))}
        </div>

        <div className="timer">Time Left: {formatTime(timeLeft)}</div>
      </div>

      {/* Question Area */}
      <div className="question-area">
        <h3>Question {selectedQuestion + 1}:</h3>
        <pre
          className="question-block full-screen-question"
          onCopy={(e) => e.preventDefault()}
          onContextMenu={(e) => e.preventDefault()}
        >
          {questions[selectedQuestion].question}
        </pre>

        {/* Volunteer notice */}
        <div className="volunteer-notice">
          ⚠️ Once all questions are solved, please inform the volunteers.
        </div>
      </div>
    </div>
  );
}
