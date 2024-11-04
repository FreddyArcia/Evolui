import { useState, useEffect, useRef } from 'react';
import { useAtom } from 'jotai';
import { isTrainingStateAtom } from '@Evolui/store/training';

// Función auxiliar para formatear el tiempo en hh:mm:ss o mm:ss
function formatTime(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const formatted = [
    hours.toString().padStart(2, '0'),
    minutes.toString().padStart(2, '0'),
    secs.toString().padStart(2, '0'),
  ].join(':');

  return hours > 0 ? formatted : formatted.substring(3);
}

type Timeout = NodeJS.Timeout | number;

const useTimer = (initialTime = 0) => {
  const [isTraining] = useAtom(isTrainingStateAtom);
  const [time, setTime] = useState(initialTime);
  const [startTime, setStartTime] = useState<number | null>(null);

  const countRef = useRef<Timeout | null>(null);

  useEffect(() => {
    if (isTraining) {
      if (startTime === null) {
        setStartTime(new Date().getTime() - time * 1000);
      }
      countRef.current = setInterval(() => {
        const now = new Date().getTime();
        setTime(Math.floor((now - startTime!) / 1000));
      }, 1000);
    } else {
      if (countRef.current !== null) {
        clearInterval(countRef.current as Timeout);
        countRef.current = null;
        setStartTime(null);
      }
    }

    return () => {
      if (countRef.current !== null) {
        clearInterval(countRef.current as Timeout);
      }
    };
  }, [isTraining, startTime]);

  const handleReset = () => {
    if (countRef.current !== null) {
      clearInterval(countRef.current as Timeout);
      countRef.current = null;
    }
    setTime(0);
    setStartTime(null);
  };

  const formattedTime = formatTime(time);

  return { formattedTime, handleReset };
};

export default useTimer;