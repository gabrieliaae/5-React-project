import { useState } from "react";

function App() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [operatorClicked, setOperatorClicked] = useState(false);

  function handleButton(index) {
    if (!isNaN(index) && !operatorClicked) {
      setA(a + String(index));
    }
    if (operatorClicked && !isNaN(index)) {
      setC(c + String(index));
    }
  }

  function handleCalcBtns(index) {
    if (index !== "=") {
      setB(index);
      setOperatorClicked(true);
    }
    if (index === "=") {
      switch (b) {
        case "+":
          setA(String(+a + +c));
          break;
        case "-":
          setA(String(+a - +c));
          break;
        case "x":
          setA(String(+a * +c));
          break;
        case "/":
          setA(String(+a / +c));
          break;
      }
      setOperatorClicked(false);
      setC("");
      setB("");
    }
  }

  const [buttons, setButtons] = useState([...Array(10).keys()]);
  const [calculatebtns, setCalcBtns] = useState([...Array(4).keys()]);

  const calcSymbols = ["+", "-", "x", "/"];
  return (
    <>
      <div className="flex items-center justify-center flex-col h-screen bg-gray-900  ">
        <div className="flex w-3x1 flex-col items-center justify-center bg-gray-700  rounded-3xl p-5">
          <input
            className="border-black border-2 w-98.75 h-15 mb-5 bg-gray-500 text-amber-50 text-3xl rounded-3xl p-3"
            type="text"
            value={operatorClicked ? c : a}
            readOnly
          />
          <div className="flex flex-row items-start justify-center gap-6">
            <div className="grid grid-cols-3 gap-6 ">
              {buttons.map((index) => {
                const displayNum = index == 0 ? 1 : index == 9 ? 0 : index + 1;
                return (
                  <button
                    key={index}
                    onClick={() => handleButton(displayNum)}
                    className={`w-20 h-20 border-2 text-black rounded-2xl flex justify-center items-center text-2xl`}
                  >
                    {displayNum}
                  </button>
                );
              })}
              <button
                onClick={() => handleCalcBtns("=")}
                className={` h-20 border-2 text-black rounded-2xl flex justify-center items-center text-2xl `}
              >
                =
              </button>
              <button
                onClick={() => {
                  setA("");
                  setB("");
                  setC("");
                  operatorClicked(false);
                }}
                className={` h-20 border-blue-500 border-2 text-blue-500 rounded-2xl flex justify-center items-center text-2xl `}
              >
                AC
              </button>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {calculatebtns.map((index) => (
                <button
                  key={calcSymbols[index]}
                  onClick={() => handleCalcBtns(calcSymbols[index])}
                  className={`w-20 h-20 border-2 text-black rounded-2xl flex justify-center items-center text-2xl `}
                >
                  {calcSymbols[index]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
