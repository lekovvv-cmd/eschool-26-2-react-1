export default function TimerDisplay({ seconds }) {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0')
  const rest = String(seconds % 60).padStart(2, '0')
  return (
    <time>
      {minutes}:{rest}
    </time>
  )
}
