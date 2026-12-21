import { ShoppingCart, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import BookCard from './BookCard'
import DeliveryOptions from './DeliveryOptions'
import GiftSection from './GiftSection'
import OrderSummary from './OrderSummary'

const initialBooks = [
  {
    id: 1,
    title: 'Дюна',
    author: 'Фрэнк Герберт',
    price: 900,
    qty: 0,
    type: 'paper',
    cover: 'soft',
  },
  {
    id: 2,
    title: 'Мастер и Маргарита',
    author: 'Михаил Булгаков',
    price: 400,
    qty: 0,
    type: 'ebook',
  },
  {
    id: 3,
    title: 'Атомные привычки',
    author: 'Джеймс Клир',
    price: 650,
    qty: 0,
    type: 'paper',
    cover: 'soft',
  },
]
const initialDelivery = { method: 'pickup', point: 'ул. Мира, 10' }
const initialGift = { isGift: false, giftNote: '' }

export default function BookOrder() {
  const [books, setBooks] = useState(initialBooks)
  const [delivery, setDelivery] = useState(initialDelivery)
  const [gift, setGift] = useState(initialGift)
  const [sent, setSent] = useState(false)

  const selected = books.filter((book) => book.qty > 0)
  const booksCount = selected.reduce((sum, book) => sum + book.qty, 0)
  const total = selected.reduce(
    (sum, book) =>
      sum + book.qty * (book.price + (book.cover === 'hard' ? 200 : 0)),
    delivery.giftWrap ? 100 : 0,
  )

  function updateBook(id, patch) {
    setBooks(
      books.map((book) => (book.id === id ? { ...book, ...patch } : book)),
    )
    setSent(false)
  }
  function reset() {
    setBooks(initialBooks)
    setDelivery(initialDelivery)
    setGift(initialGift)
    setSent(false)
  }
  function submit(event) {
    event.preventDefault()
    setSent(true)
  }

  return (
    <section id="order">
      <h2>
        <ShoppingCart />
        Заказ книг
      </h2>
      <form onSubmit={submit}>
        <div className="books">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onChange={(patch) => updateBook(book.id, patch)}
            />
          ))}
        </div>
        <div className="options">
          <DeliveryOptions
            delivery={delivery}
            onChange={(patch) => {
              setDelivery({ ...delivery, ...patch })
              setSent(false)
            }}
          />
          <GiftSection
            {...gift}
            onChange={(patch) => {
              setGift({ ...gift, ...patch })
              setSent(false)
            }}
          />
        </div>
        <div className="row summary">
          <OrderSummary booksCount={booksCount} total={total} />
          <button type="button" className="secondary" onClick={reset}>
            <RotateCcw />
            Сбросить
          </button>
          <button disabled={!booksCount}>Оформить заказ</button>
        </div>
        {sent && (
          <>
            <h3>Заказ оформлен</h3>
            <pre>
              {JSON.stringify(
                { books: selected, delivery, ...gift, booksCount, total },
                null,
                2,
              )}
            </pre>
          </>
        )}
      </form>
    </section>
  )
}
