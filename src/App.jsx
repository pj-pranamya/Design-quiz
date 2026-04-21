import { useState } from "react";
import "./App.css";

function App() {
  const questions = [
    {
      image: "https://via.placeholder.com/700x300?text=Design+Scene+1",
      sceneTitle: "Observe the Interface",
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
      image: "https://via.placeholder.com/700x300?text=Design+Scene+2",
      sceneTitle: "Analyze the Layout",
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
  const [screen, setScreen] = useState("scene"); // scene / question / end
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [reason, setReason] = useState("");
  const [feedback, setFeedback] = useState("");

  const question = questions[currentIndex];
  const isCorrect = selectedOption === question.correct;
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const submitAnswer = () => {
    if (selectedOption === null) return;
    setShowResult(true);
  };

  const submitReason = () => {
    if (!reason.trim()) return;

    if (isCorrect) {
      setFeedback(
        "Strong reasoning. You identified the correct concept. Mention accessibility and hierarchy for an even stronger answer."
      );
    } else {
      setFeedback(
        "Interesting thought process. Revisit how contrast guides attention and improves readability."
      );
    }
  };

  const nextLevel = () => {
    const next = currentIndex + 1;

    if (next < questions.length) {
      setCurrentIndex(next);
      setScreen("scene");
      setSelectedOption(null);
      setShowResult(false);
      setReason("");
      setFeedback("");
    } else {
      setScreen("end");
    }
  };

  const restartGame = () => {
    setCurrentIndex(0);
    setScreen("scene");
    setSelectedOption(null);
    setShowResult(false);
    setReason("");
    setFeedback("");
  };

  return (
    <div className="container">
      <div className="card fade">

        {/* Progress */}
        {screen !== "end" && (
          <>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <div className="progress-text">
              Level {currentIndex + 1} / {questions.length}
            </div>
          </>
        )}

        {/* SCENE SCREEN */}
        {screen === "scene" && (
          <div className="scene-wrap">
            <h1 className="title">{question.sceneTitle}</h1>

            <img
              src={question.image}
              alt="scene"
              className="scene-img"
            />

            <p className="scene-sub">
              Study the design carefully before answering.
            </p>

            <button
              className="submit"
              onClick={() => setScreen("question")}
            >
              Start →
            </button>
          </div>
        )}

        {/* QUESTION SCREEN */}
        {screen === "question" && (
          <>
            <h2 className="question">{question.text}</h2>

            <div className="options">
              {question.options.map((option, index) => {
                let className = "option";

                if (selectedOption === index) className += " selected";

                if (showResult) {
                  if (index === question.correct) className += " correct";
                  else if (index === selectedOption) className += " wrong";
                }

                return (
                  <button
                    key={index}
                    className={className}
                    disabled={showResult}
                    onClick={() => setSelectedOption(index)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {!showResult && (
              <button className="submit" onClick={submitAnswer}>
                Submit
              </button>
            )}

            {/* RESULT */}
            {showResult && (
              <div className="result fade">
                {isCorrect ? (
                  <h3 className="correct-text">Correct</h3>
                ) : (
                  <h3 className="wrong-text">Wrong</h3>
                )}

                <p>{question.explanation}</p>

                {/* Reason */}
                <h4 style={{ marginTop: "18px" }}>
                  Why did you choose this answer?
                </h4>

                <textarea
                  placeholder="Enter your reasoning..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />

                {!feedback && (
                  <button
                    className="submit"
                    onClick={submitReason}
                  >
                    Submit Reason
                  </button>
                )}

                {/* Feedback */}
                {feedback && (
                  <div className="feedback fade">
                    <strong>Feedback:</strong>
                    <p>{feedback}</p>

                    <button
                      className="submit"
                      onClick={nextLevel}
                    >
                      Continue →
                    </button>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* END SCREEN */}
        {screen === "end" && (
          <div className="scene-wrap">
            <h1 className="title">Completed</h1>
            <p className="scene-sub">
              You finished all design challenges.
            </p>

            <button className="submit" onClick={restartGame}>
              Restart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;