import { useEffect, useState } from "react";

const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  const [input, setInput] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, seconds]);

  const handleStart = () => {
    if (seconds === 0) {
      setSeconds(Number(input));
    }

    setIsRunning(true);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-sm">
      <h2 className="text-2xl font-bold mb-4 text-center">Timer</h2>

      <div className="text-4xl font-mono text-center mb-4">{seconds}s</div>

      <input
        type="number"
        placeholder="Enter seconds"
        className="w-full border p-2 rounded-lg mb-4"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div className="flex justify-center gap-3">
        <button
          onClick={handleStart}
          className="bg-green-500 text-white px-4 py-2 rounded-lg"
        >
          Start
        </button>

        <button
          onClick={() => setIsRunning(false)}
          className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
        >
          Pause
        </button>

        <button
          onClick={() => {
            setSeconds(0);
            setInput("");
            setIsRunning(false);
          }}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Timer;
