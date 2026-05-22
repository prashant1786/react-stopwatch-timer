import Stopwatch from "./components/Stopwatch";
import Timer from "./components/Timer";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row items-center justify-center gap-10 p-6">
      <Stopwatch />
      <Timer />
    </div>
  );
}

export default App;
