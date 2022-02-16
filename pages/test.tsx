import useCountdownTimer from '../hook/useTimer';

export default function Test() {
  const [time, start, reset] = useCountdownTimer(1 * 60 * 1000); // countdown of 10 minutes
  const minutes = Math.floor(time / 60 / 1000);

  const seconds = Math.floor((time - minutes * 60 * 1000) / 1000);
  const secondsString = seconds.toString().padStart(2, '0');
  const minuteString = minutes.toString().padStart(2, '0');
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="flex flex-col space-y-4">
        <div className="rounded-lg border-2 p-4 text-center">
          {minuteString}:{secondsString}
        </div>
        <div className="flex space-x-4">
          <button onClick={start}>Start</button>
          <button onClick={reset}>Reset</button>
        </div>
      </div>
    </div>
  );
}
