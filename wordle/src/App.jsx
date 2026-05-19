import { useState, useRef, useEffect } from "react";

const ROWS = 5;
const COLS = 5;
const api = "https://api.dictionaryapi.dev/api/v2/entries/en/";

const createGrid = () =>
  Array.from({ length: ROWS }, () => Array(COLS).fill(""));

const createColorGrid = () =>
  Array.from({ length: ROWS }, () => Array(COLS).fill(""));

const words = [
  "apple",
  "brave",
  "crane",
  "dream",
  "eagle",
  "flame",
  "grape",
  "house",
  "image",
  "jolly",
  "knife",
  "lemon",
  "magic",
  "noble",
  "ocean",
  "pride",
  "queen",
  "river",
  "stone",
  "table",
  "under",
  "vivid",
  "whale",
  "xenon",
  "young",
  "zebra",
  "about",
  "above",
  "actor",
  "admit",
  "adopt",
  "after",
  "again",
  "agent",
  "agree",
  "alarm",
  "album",
  "alert",
  "alien",
  "angle",
  "angry",
  "apart",
  "arena",
  "argue",
  "arise",
  "array",
  "aside",
  "asset",
  "audio",
  "award",
  "aware",
  "basic",
  "beach",
  "begin",
  "below",
  "bench",
  "birth",
  "black",
  "blade",
  "blank",
  "blind",
  "block",
  "blood",
  "board",
  "brain",
  "brand",
  "bread",
  "break",
  "bring",
  "broad",
  "brown",
  "build",
  "cable",
  "carry",
  "catch",
  "cause",
  "chain",
  "chair",
  "charm",
  "chart",
  "check",
  "chest",
  "chief",
  "child",
  "civil",
  "claim",
  "class",
  "clean",
  "clear",
  "climb",
  "clock",
  "close",
  "cloud",
  "coach",
  "coast",
  "count",
  "cover",
  "craft",
  "cream",
  "crime",
];

export default function App() {
  const [grid, setGrid] = useState(createGrid());
  const [activeRow, setActiveRow] = useState(0);
  const inputRefs = useRef([]);
  const [error, setError] = useState(false);
  const [colors, setColors] = useState(createColorGrid());
  const [randomWord, setRandomWord] = useState("");
  const [btnDisable, setBtnDisable] = useState(false);
  const [winner, setWinner] = useState(false);
  const [lost, setLost] = useState(false);
  const [isWordUsed, setIsWordUsed] = useState(false);
  const [usedWords, setusedWords] = useState([]);

  function restart() {
    setRandomWord("");
    setGrid(createGrid());
    setColors(createColorGrid());
    setError(false);
    setBtnDisable(false);
    setActiveRow(0);
    setWinner(false);
    setLost(false);
    setusedWords([]);
  }
  function LostTab() {
    return (
      <div className="flex flex-col  bg-gray-900 h-screen justify-center text-center items-center gap-7">
        <h1 className="text-3xl text-white border-2 w-140 h-15 p-2 bg-red-800">
          You Havent Guessed The Word "{randomWord}"
        </h1>
        <button
          className="text-2xl text-white border-2 rounded-3xl w-40 bg-green-700 h-10"
          onClick={() => {
            restart();
          }}
        >
          Play Again
        </button>
      </div>
    );
  }

  function WinnerTab() {
    return (
      <div className="flex flex-col  bg-gray-900 h-screen justify-center text-center items-center gap-7">
        <h1 className="text-3xl text-white border-2 w-112.5 h-15 p-2 bg-green-950">
          You've Guessed the word
        </h1>
        <button
          className="text-2xl text-white border-2 rounded-3xl w-40 bg-green-700 h-10"
          onClick={() => {
            restart();
          }}
        >
          Play Again
        </button>
      </div>
    );
  }

  const handleChange = (row, col, val) => {
    setError(false);
    setIsWordUsed(false);
    if (row !== activeRow) return;

    const letter = val.replace(/[^a-zA-Z]/g, "").slice(-1); // only letters
    const updated = grid.map((r) => [...r]);
    updated[row][col] = letter;
    setGrid(updated);

    if (letter && col < COLS - 1) {
      inputRefs.current[row][col + 1].focus();
    }
  };

  const handleKeyDown = async (e, row, col) => {
    if (e.key === "Backspace" && !grid[row][col]) {
      if (col > 0) {
        inputRefs.current[row][col - 1].focus();
      }
    }
    if (row !== activeRow || randomWord == "") return;

    if (e.key === "Enter") {
      const rowFilled = grid[row].every((cell) => cell !== "");
      if (!rowFilled) return;

      const currentWord = grid[row].join("");
      if (usedWords.includes(currentWord)) {
        setIsWordUsed(true);
        return;
      }

      const isWord = await fetch(`${api}${currentWord}`);
      if (isWord.status == 404) {
        setError(true);
        return;
      }
      setError(false);
      setIsWordUsed(false);

      setusedWords((prev) => [...prev, currentWord]);

      const guess = grid[activeRow].join("");
      const newColors = colors.map((r) => [...r]);

      const letterCount = {};
      for (let char of randomWord) {
        letterCount[char] = (letterCount[char] || 0) + 1;
      }

      for (let i = 0; i < COLS; i++) {
        if (guess[i] === randomWord[i]) {
          newColors[activeRow][i] = "green";
          letterCount[guess[i]]--; // use up this letter
        }
      }

      for (let i = 0; i < COLS; i++) {
        if (newColors[activeRow][i]) continue; // skip green letters
        if (letterCount[guess[i]] > 0) {
          newColors[activeRow][i] = "yellow";
          letterCount[guess[i]]--;
        } else {
          newColors[activeRow][i] = "black"; // letter not in word
        }
      }
      setColors(newColors);

      const isCorrect = newColors[activeRow].every((c) => c === "green");
      if (isCorrect) setWinner(true);
      if (!isCorrect && activeRow == ROWS - 1) setLost(true);
      if (activeRow < ROWS - 1) {
        const nextRow = activeRow + 1;
        setActiveRow(nextRow);
      }
    }
  };
  if (winner) {
    return <WinnerTab />;
  }
  if (lost) {
    return <LostTab />;
  }
  return (
    <div className="flex flex-col gap-2 bg-gray-900 h-screen justify-center">
      {error && (
        <div className="text-red-600 text-center text-2xl">
          <h1>This Word Doesn't Exist</h1>
        </div>
      )}
      {isWordUsed && (
        <div className="text-yellow-600 text-center text-2xl">
          <h1>This Word Was already Used</h1>
        </div>
      )}
      {grid.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-2 justify-center">
          {row.map((val, colIndex) => (
            <input
              key={colIndex}
              ref={(el) => {
                if (!inputRefs.current[rowIndex])
                  inputRefs.current[rowIndex] = [];
                inputRefs.current[rowIndex][colIndex] = el;
              }}
              value={val}
              onChange={(e) => handleChange(rowIndex, colIndex, e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, rowIndex, colIndex)}
              disabled={rowIndex !== activeRow}
              maxLength={1}
              className={`w-12.5 h-12.5 text-center text-[24px] text-white  ${colors[rowIndex][colIndex] === "green" ? "bg-green-600" : colors[rowIndex][colIndex] === "yellow" ? "bg-yellow-500" : colors[rowIndex][colIndex] === "black" ? "bg-gray-900" : ""} border-2 border-solid border-[#ccc]`}
            />
          ))}
        </div>
      ))}
      <div className="flex justify-center gap-4">
        <button
          className={`${randomWord == "" ? "bg-gray-600" : "bg-green-600"} text-amber-50 rounded-3xl w-12.5 h-8`}
          onClick={() => {
            setRandomWord(words[parseInt(Math.random() * 100)]);
          }}
          disabled={btnDisable}
        >
          Play
        </button>
        <button
          className="bg-red-800 text-white rounded-3xl w-12.5"
          onClick={() => {
            restart();
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
