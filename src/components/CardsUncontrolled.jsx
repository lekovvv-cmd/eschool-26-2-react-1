import { Search } from 'lucide-react'
import { useRef, useState } from 'react'
import { filterCards } from '../cards'
import CardList from './CardList'
export default function CardsUncontrolled() {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  function clear() {
    setQuery('')
    inputRef.current.value = ''
    inputRef.current.focus()
  }
  return (
    <div className="uncontrolled">
      <div className="row">
        <Search />
        <input
          aria-label="Поиск по карточкам"
          placeholder="Найти по названию или описанию"
          ref={inputRef}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="secondary" onClick={clear}>
          Очистить
        </button>
      </div>
      <CardList cards={filterCards(query)} />
    </div>
  )
}
