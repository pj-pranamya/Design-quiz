import { useState } from "react";
import "./App.css";

function App() {
  const questions = [
    {
      image: "https://via.placeholder.com/400x200",
      text: "Which design principle improves readability the most?",
      options: [
        "Using many colors",
        "Proper contrast",
        "Adding more text",
        "Using random fonts",
      ],
      correct: 1,
      explanation:
        "Proper contrast improves readability by clearly separating elements.",
    },
    {
      image: "https://via.placeholder.com/400x200",
      text: "What improves visual hierarchy?",
      options: [
        "Same font size everywhere",
        "Using contrast and size",
        "Random spacing",
        "Too many colors",
      ],
      correct: 1,
      explanation:
        "Hierarchy is created using size, contrast, and spacing.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [screen, setScreen] = useState("scene");
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const question = questions[currentIndex];
  const isCorrect = selectedOption === question.correct;

  return (
    <div className="container">
      <div className="card">

        {/* PROGRESS BAR */}
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${((currentIndex + 1) / questions.length) * 100}%`,
            }}
          ></div>
        </div>

        {/* PROGRESS TEXT */}
        <div className="progress-text">
          Level {currentIndex + 1} / {questions.length}
        </div>

        {/* SCREEN 1: SCENE */}
        {screen === "scene" && (
          <div className="fade">
            <h1 className="title">Observe</h1>

            <img src={question.image} alt="scene" className="scene-img" />

            <button
              className="submit"
              onClick={() => setScreen("question")}
            >
              Start →
            </button>
          </div>
        )}

        {/* SCREEN 2: QUESTION */}
        {screen === "question" && (
          <div className="fade">
            <h2 className="question">{question.text}</h2>

            <div className="options">
              {question.options.map((option, index) => {
                let className = "option";

                if (selectedOption === index) {
                  className += " selected";
                }

                if (showResult) {
                  if (index === question.correct) {
                    className += " correct";
                  } else if (index === selectedOption) {
                    className += " wrong";
                  }
                }

                return (
                  <button
                    key={index}
                    className={className}
                    onClick={() => setSelectedOption(index)}
                    disabled={showResult}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {!showResult && (
              <button
                className="submit"
                onClick={() => {
                  if (selectedOption === null) return;
                  setShowResult(true);
                }}
              >
                Submit
              </button>
            )}

            {showResult && (
              <div className="result">
                <h3 className={isCorrect ? "correct-text" : "wrong-text"}>
                  {isCorrect ? "Correct" : "Not quite"}
                </h3>

                <p>{question.explanation}</p>

                <button
                  className="submit"
                  onClick={() => {
                    const next = currentIndex + 1;

                    if (next < questions.length) {
                      setCurrentIndex(next);
                      setSelectedOption(null);
                      setShowResult(false);
                      setScreen("scene");
                    } else {
                      setScreen("end");
                    }
                  }}
                >
                  Continue →
                </button>
              </div>
            )}
          </div>
        )}

        {/* FINAL SCREEN */}
        {screen === "end" && (
          <div className="fade">
            <h2>🎉 Completed</h2>
            <p>You finished all scenarios.</p>

            <button
              className="submit"
              onClick={() => {
                setCurrentIndex(0);
                setSelectedOption(null);
                setShowResult(false);
                setScreen("scene");
              }}
            >
              Play Again
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;