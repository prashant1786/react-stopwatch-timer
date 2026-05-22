import { useEffect, useState } from "react";
import { formatTime } from "../utils/formatTime";

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-sm">
      <h2 className="text-2xl font-bold mb-4 text-center">Stopwatch</h2>

      <div className="text-4xl font-mono text-center mb-6">
        {formatTime(time)}
      </div>

      <div className="flex justify-center gap-3">
        <button
          onClick={() => setIsRunning(true)}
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
            setTime(0);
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

export default Stopwatch;
