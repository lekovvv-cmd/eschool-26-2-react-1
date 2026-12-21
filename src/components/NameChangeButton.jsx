import { Shuffle } from 'lucide-react'
export default function NameChangeButton({ onNameChange }) {
  return (
    <button className="secondary" onClick={onNameChange}>
      <Shuffle />
      Сменить имя
    </button>
  )
}
