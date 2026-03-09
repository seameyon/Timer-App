import React, { useState, useRef } from 'react';

function TimerApp() {
  const [time, setTime] = useState(0);
  const intervalRef = useRef(null);

  const startTimer = () => {
    if (intervalRef.current !== null) return;
    intervalRef.current = setInterval(() => {
      setTime((prevTime) => prevTime + 1);
    }, 1000);
  };

  const pauseTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setTime(0);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h1>Таймер: {time} сек</h1>
      <button onClick={startTimer} style={{ margin: '5px', padding: '10px 20px', fontSize: '16px' }}>Старт</button>
      <button onClick={pauseTimer} style={{ margin: '5px', padding: '10px 20px', fontSize: '16px' }}>Пауза</button>
      <button onClick={resetTimer} style={{ margin: '5px', padding: '10px 20px', fontSize: '16px' }}>Нулиране</button>
    </div>
  );
}

export default TimerApp;
