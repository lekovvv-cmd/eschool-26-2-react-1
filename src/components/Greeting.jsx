export default function Greeting({ name, changed }) {
  return (
    <h2>
      Привет, {changed && 'у тебя поменялось имя, теперь ты '}
      {name}!
    </h2>
  )
}
