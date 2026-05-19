import { useState } from "react";

function MyApp() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [turns, setTurns] = useState(0);

  function Zero() {
    return <div className="text-6xl font-extrabold text-blue-500">○</div>;
  }

  function Cross() {
    return (
      <div className="m-auto h-20 w-15 text-6xl font-bold text-red-500">x</div>
    );
  }
  function WinnerZero({ winner }) {
    return (
      <div className="bg-blue-500 flex flex-col justify-center items-center gap-4 h-screen">
        <h1 className="text-2xl font-bold text-white">
          The winner is {winner}!
        </h1>
        <button
          onClick={resetGame}
          className="mt-4 border px-6 py-3 bg-white text-black rounded"
        >
          Play Again
        </button>
      </div>
    );
  }
  function WinnerCross({ winner }) {
    return (
      <div className="bg-red-500 flex flex-col justify-center items-center gap-4 h-screen">
        <h1 className="text-2xl font-bold text-white">
          The winner is {winner}!
        </h1>
        <button
          onClick={resetGame}
          className="mt-4 border px-6 py-3 bg-white text-black rounded"
        >
          Play Again
        </button>
      </div>
    );
  }

  function calculateWinner(board) {
    const winningComb = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 4, 8],
      [2, 4, 6],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
    ];
    for (let combo of winningComb) {
      const [a, b, c] = combo;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a]; // Return "X" or "O"
      }
    }
    return null;
  }

  const winner = calculateWinner(board);

  function handleClick(index) {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setTurns(turns + 1);
    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
    setTurns(0);
  }

  // If there's a winner, show winner screen
  if (winner) {
    return (
      <>
        {winner == "O" ? (
          <WinnerZero winner={winner} />
        ) : (
          <WinnerCross winner={winner} />
        )}
      </>
    );
  }
  if (turns == 9) {
    return (
      <div className="bg-slate-800 flex flex-col justify-center items-center gap-4 h-screen">
        <h1 className="text-2xl font-bold text-white">It is a Draw</h1>
        <button
          onClick={resetGame}
          className="mt-4 border px-6 py-3 bg-white text-black rounded"
        >
          Play Again
        </button>
      </div>
    );
  }
  // Otherwise show the game
  return (
    <>
      <div className="flex justify-between w-screen h-screen bg-slate-800">
        <div className="relative w-1/3 bg-red-500 h-5/6 m-auto rounded-4xl flex items-center justify-around">
          <h1 className="text-red-950 text-5xl">
            It is X's turn
            {!isXTurn && (
              <div className="absolute inset-0 bg-black/70 rounded-4xl"></div>
            )}
          </h1>
        </div>

        <div className="gameBox flex flex-col items-center justify-center gap-4 mb-10 w-1/3">
          <div className=" grid grid-cols-3 gap-2 overflow-hidden">
            {board.map((cell, index) => (
              <button
                key={index}
                onClick={() => handleClick(index)}
                className="w-20 h-20 border-2 text-amber-50 rounded-2xl flex justify-center items-center"
              >
                {cell === "X" && <Cross />}
                {cell === "O" && <Zero />}
              </button>
            ))}
          </div>
        </div>
        <div className="relative w-1/3 bg-blue-500 h-5/6 m-auto rounded-4xl flex items-center justify-around ">
          <h1 className="text-blue-950 text-5xl ">It is O's turn</h1>
          {isXTurn && (
            <div className="absolute inset-0 bg-black/70 rounded-4xl"></div>
          )}
        </div>
      </div>
    </>
  );
}

export default MyApp;
