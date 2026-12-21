import { Book } from 'lucide-react'
export default function BookCard({ book, onChange }) {
  const { title, author, qty, price, type, cover } = book
  return (
    <article>
      <div className="title">
        <Book />
        <div>
          <h3>{title}</h3>
          <p>{author}</p>
        </div>
      </div>
      <div className="row">
        <strong>{price + (cover === 'hard' ? 200 : 0)} ₽</strong>
        <button
          type="button"
          aria-label={'Убрать ' + title}
          disabled={!qty}
          onClick={() => onChange({ qty: qty - 1 })}
        >
          −
        </button>
        <span>{qty}</span>
        <button
          type="button"
          aria-label={'Добавить ' + title}
          onClick={() => onChange({ qty: qty + 1 })}
        >
          +
        </button>
      </div>
      <label>
        Формат
        <select
          value={type}
          onChange={(e) =>
            onChange({
              type: e.target.value,
              cover: e.target.value === 'paper' ? 'soft' : undefined,
            })
          }
        >
          <option value="paper">Бумажная</option>
          <option value="ebook">Электронная</option>
        </select>
      </label>
      {type === 'paper' && (
        <label>
          Обложка
          <select
            value={cover}
            onChange={(e) => onChange({ cover: e.target.value })}
          >
            <option value="soft">Мягкая</option>
            <option value="hard">Твёрдая (+200 ₽)</option>
          </select>
        </label>
      )}
    </article>
  )
}
