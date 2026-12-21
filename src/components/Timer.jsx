import { Timer as Stopwatch } from 'lucide-react'
import { useEffect, useState } from 'react'
import TimerDisplay from './TimerDisplay'
import TimerControls from './TimerControls'
export default function Timer() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  useEffect(() => {
    if (!isRunning) return
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [isRunning])
  return (
    <section id="timer">
      <h2>
        <Stopwatch />
        Таймер
        <span className={isRunning ? 'running' : 'idle'}>
          {isRunning ? 'Идёт отсчёт' : 'Остановлен'}
        </span>
      </h2>
      <TimerDisplay seconds={seconds} />
      <progress
        aria-label="Секунды текущей минуты"
        max="60"
        value={seconds % 60}
      />
      <TimerControls
        isRunning={isRunning}
        onToggle={() => setIsRunning(!isRunning)}
        onBack={() => setSeconds((s) => Math.max(0, s - 5))}
        onForward={() => setSeconds((s) => s + 5)}
        onReset={() => {
          setSeconds(0)
          setIsRunning(false)
        }}
      />
    </section>
  )
}
