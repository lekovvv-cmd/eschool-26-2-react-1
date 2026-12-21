export default function OrderSummary({ booksCount, total }) {
  return (
    <div className="total" aria-live="polite">
      <span>
        Книг <b>{booksCount}</b>
      </span>
      <span>
        Итого <strong>{total} ₽</strong>
      </span>
    </div>
  )
}
