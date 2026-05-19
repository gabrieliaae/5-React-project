import { useState, useEffect, useRef } from "react";

function ReactionTimer({ onStop }) {
  const [elapsed, setElapsed] = useState(0);
  const startTimeRef = useRef(performance.now());
  const animRef = useRef(null);

  useEffect(() => {
    startTimeRef.current = performance.now();
    const tick = () => {
      setElapsed(performance.now() - startTimeRef.current);
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  const ms = Math.floor(elapsed);

  return (
    <button
      className="h-screen w-screen bg-red-700 text-white text-4xl"
      onClick={() => onStop(ms)}
    >
      CLICK!
    </button>
  );
}

function RandomTime({ onReady }) {
  const [target] = useState(() => Math.floor(Math.random() * 10000) + 5000);
  const [elapsed, setElapsed] = useState(0);
  const startTimeRef = useRef(performance.now());
  const animRef = useRef(null);

  useEffect(() => {
    startTimeRef.current = performance.now();
    const tick = () => {
      const now = performance.now() - startTimeRef.current;
      if (now >= target) {
        setElapsed(target);
        onReady(); // signal App that it's time
      } else {
        setElapsed(now);
        animRef.current = requestAnimationFrame(tick);
      }
    };
    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  if ((target * 75) / 100 < elapsed) return <Dots green={1} />;
  if ((target * 40) / 100 < elapsed) return <Dots green={2} />;
  if ((target * 25) / 100 < elapsed) return <Dots green={3} />;
  if ((target * 15) / 100 < elapsed) return <Dots green={4} />;
  return <Dots green={5} />;
}

function Dots({ green }) {
  return (
    <div className="flex items-center mt-2.5 justify-between w-50">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={`border-2 border-white w-5 h-5 rounded-full ${i <= green ? "bg-green-700" : "bg-red-700"}`}
        />
      ))}
    </div>
  );
}

function App() {
  const [phase, setPhase] = useState("idle"); // idle | waiting | react | result
  const [reactionTime, setReactionTime] = useState(null);

  const handleStop = (ms) => {
    setReactionTime(ms);
    setPhase("result");
  };

  return (
    <div className="flex justify-center flex-col items-center h-screen bg-gray-700">
      {phase === "idle" && (
        <>
          <Dots green={5} />
          <button
            className="border mt-4 px-4 py-2 bg-green-600"
            onClick={() => setPhase("waiting")}
          >
            Start
          </button>
        </>
      )}
      {phase === "waiting" && <RandomTime onReady={() => setPhase("react")} />}
      {phase === "react" && <ReactionTimer onStop={handleStop} />}
      {phase === "result" && (
        <>
          <p className="text-2xl text-amber-50">
            Your reaction time: {reactionTime}ms
          </p>
          <button
            className="border mt-4 px-4 py-2 bg-red-800"
            onClick={() => setPhase("idle")}
          >
            Try Again
          </button>
        </>
      )}
    </div>
  );
}

export default App;
