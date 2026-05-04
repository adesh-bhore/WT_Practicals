import { useEffect, useState } from 'react';

function formatTime(date) {
  return date.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}

function DigitalClock() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timerId);
  }, [isRunning]);

  return (
    <main className="clock-page">
      <section className="clock-panel" aria-label="Digital clock">
        <p className="clock-label">Real-Time Digital Clock</p>
        <h1 className="clock-time">{formatTime(currentTime)}</h1>
        <button
          className="clock-button"
          type="button"
          onClick={() => setIsRunning((running) => !running)}
        >
          {isRunning ? 'Stop Clock' : 'Start Clock'}
        </button>
      </section>
    </main>
  );
}

export default function App() {
  return <DigitalClock />;
}
