import { useRef, useState } from 'react';

export default function useCountdownTimer(
  totalTime: number,
  accuracy: number = 1000
): [number, () => void, () => void] {
  const [remainingTime, setRemainingTime] = useState(totalTime);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const endTimeRef = useRef(0);

  const timer = () => {
    if (remainingTime <= 0) {
      setRemainingTime(0);
      timeoutRef.current && clearTimeout(timeoutRef.current);
    } else {
      setRemainingTime(endTimeRef.current - Date.now());
      timeoutRef.current = setTimeout(timer, accuracy);
    }
  };

  const startTimer = () => {
    endTimeRef.current = Date.now() + totalTime;
    timeoutRef.current = setTimeout(timer, 0);
  };

  const resetTimer = () => {
    timeoutRef.current && clearTimeout(timeoutRef.current);
    setRemainingTime(totalTime);
  };

  return [remainingTime, startTimer, resetTimer];
}
