import { Layers } from 'lucide-react'
import Header from './components/Header'
import Container from './components/Container'
import BookOrder from './components/BookOrder'
import Timer from './components/Timer'
import Quotes from './components/Quotes'
import CardsControlled from './components/CardsControlled'
import CardsUncontrolled from './components/CardsUncontrolled'
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Container />
        <div className="dashboard">
          <BookOrder />
          <div className="tools">
            <Timer />
            <Quotes />
          </div>
        </div>
        <section className="filter">
          <div className="filter-heading">
            <h2>
              <Layers />
              Карточки
            </h2>
            <label className="mode">
              <span className="controlled">Контролируемое поле</span>
              <span className="uncontrolled">Неконтролируемое поле</span>
              <input
                type="checkbox"
                role="switch"
                aria-label="Контролируемое поле"
                defaultChecked
              />
            </label>
          </div>
          <CardsControlled />
          <CardsUncontrolled />
        </section>
      </main>
    </>
  )
}
