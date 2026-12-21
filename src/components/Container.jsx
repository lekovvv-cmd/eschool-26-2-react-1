import { useState } from 'react'
import Greeting from './Greeting'
import NameChangeButton from './NameChangeButton'
import Card from './Card'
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
    <section>
      <div className="row">
        <Greeting name={name} changed={changed} />
        <NameChangeButton onNameChange={changeName} />
      </div>
      <div className="cards">
        <Card title="Солнце" description="Звезда" color="yellow">
          Центр системы
        </Card>
        <Card title="Земля" description="Планета" color="blue">
          Наш дом
        </Card>
        <Card title="Луна" description="Спутник" color="gray" />
        <Card title="Марс" description="Красная планета" color="pink">
          Два спутника
        </Card>
        <Card title="Венера" description="Сосед Земли" color="orange" />
        <Card title="Сатурн" description="Газовый гигант" color="green">
          Есть кольца
        </Card>
      </div>
    </section>
  )
}
