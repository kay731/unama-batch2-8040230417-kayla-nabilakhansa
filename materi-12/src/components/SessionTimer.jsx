import React, { useEffect, useState } from 'react';

import CustomButton from './CustomButton.jsx';

export default function SessionTimer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setSeconds(previous => previous + 1), 1000);
    return () => clearInterval(timer);
  }, [running]);

  const time = [Math.floor(seconds / 60), seconds % 60]
    .map(value => String(value).padStart(2, '0')).join(':');

  function reset() {
    setRunning(false);
    setSeconds(0);
  }

  return <section aria-labelledby="timer">
    <h2 id="timer">Waktu sesi</h2>
    <p className="time">{time}</p>
    <div className="actions">
      <CustomButton disabled={running} onClick={() => setRunning(true)}>Mulai</CustomButton>
      <CustomButton disabled={!running} onClick={() => setRunning(false)}>Jeda</CustomButton>
      <CustomButton onClick={reset}>Reset</CustomButton>
    </div>
  </section>;
}
