import { useState } from "react";
import "./App.css";

function App() {
  const [randomVal, setRandomVal] = useState(
    Math.trunc(Math.random() * 20) + 1
  );
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("Start guessing...");
  const [score, setScore] = useState(20);
  const [highscore, setHighscore] = useState(0);
  const [number, setNumber] = useState("?");
  const [bgColor, setBgColor] = useState("#222");

  const handleCheck = () => {
    const val = Number(guess);

    if (!val) {
      setMessage("No Number");
    } else if (val === randomVal) {
      setMessage("Correct Number");
      setBgColor("green");
      setNumber(randomVal);

      if (score > highscore) {
        setHighscore(score);
      }
    } else if (val > randomVal) {
      if (score > 1) {
        setMessage("Too High");
        setScore(score - 1);
      } else {
        setMessage("You lost the game");
        setScore(0);
      }
    } else if (val < randomVal) {
      if (score > 1) {
        setMessage("Too Low");
        setScore(score - 1);
      } else {
        setMessage("You lost the game");
        setScore(0);
      }
    }
  };

  const handleAgain = () => {
    setRandomVal(Math.trunc(Math.random() * 20) + 1);
    setGuess("");
    setMessage("Start guessing...");
    setScore(20);
    setNumber("?");
    setBgColor("#222");
  };

  return (
    <div style={{ backgroundColor: bgColor, minHeight: "100vh" }}>
      <header>
        <h1>Guess My Number!</h1>
        <p className="between">(Between 1 and 20)</p>

        <button className="btn again" onClick={handleAgain}>
          Again!
        </button>

        <div className="number">{number}</div>
      </header>

      <main>
        <section className="left">
          <input
            type="number"
            className="guess"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
          />

          <button className="btn check" onClick={handleCheck}>
            Check!
          </button>
        </section>

        <section className="right">
          <p className="message">{message}</p>

          <p className="label-score">
            💯 Score: <span>{score}</span>
          </p>

          <p className="label-highscore">
            🥇 Highscore: <span>{highscore}</span>
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;