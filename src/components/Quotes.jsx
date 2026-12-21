import { Quote, AlertTriangle } from 'lucide-react'
import { useEffect, useState } from 'react'
import CategorySelect from './CategorySelect'
import QuoteCard from './QuoteCard'

export default function Quotes() {
  const [quote, setQuote] = useState(null)
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('loading')
  const [requestId, setRequestId] = useState(0)

  function requestQuote(nextCategory) {
    setStatus('loading')
    setCategory(nextCategory)
    setRequestId((id) => id + 1)
  }

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    const query = category ? '?categories=' + encodeURIComponent(category) : ''
    const url =
      requestId === 0 ? '/api/quoteoftheday' : '/api/randomquotes' + query

    async function loadQuote() {
      try {
        const response = await fetch(url, { signal })
        if (!response.ok) throw new Error('HTTP ' + response.status)
        const [result] = await response.json()
        if (!result?.quote) throw new Error('Нет цитаты')
        if (signal.aborted) return
        setQuote(result)
        setStatus('ready')
      } catch (error) {
        if (!signal.aborted && error.name !== 'AbortError') setStatus('error')
      }
    }
    loadQuote()
    return () => controller.abort()
  }, [category, requestId])

  return (
    <section id="quotes">
      <h2>
        <Quote />
        Цитаты
      </h2>
      <div className="row">
        <CategorySelect value={category} onChange={requestQuote} />
        <button onClick={() => requestQuote('')}>
          Получить случайную цитату
        </button>
      </div>
      <div aria-live="polite">
        {status === 'loading' && <p>Загрузка...</p>}
        {status === 'error' && (
          <p className="error">
            <AlertTriangle />
            Не удалось загрузить цитату. Проверьте подключение и ключ API
            Ninjas.
          </p>
        )}
        {status === 'ready' && <QuoteCard quote={quote} />}
      </div>
    </section>
  )
}
