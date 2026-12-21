import { UserRound } from 'lucide-react'
import { useState } from 'react'
import Greeting from './Greeting'
import NameChangeButton from './NameChangeButton'

const names = ['Антон', 'Вера', 'Лев', 'Маша', 'Павел', 'Анна']
function randomName(previous) {
  const options = names.filter((name) => name !== previous)
  return options[Math.floor(Math.random() * options.length)]
}
export default function Container() {
  const [name, setName] = useState(randomName)
  const [changed, setChanged] = useState(false)
  function changeName() {
    setName(randomName(name))
    setChanged(true)
  }
  return (
    <section className="welcome">
      <div className="row">
        <UserRound />
        <Greeting name={name} changed={changed} />
        <NameChangeButton onNameChange={changeName} />
      </div>
    </section>
  )
}
