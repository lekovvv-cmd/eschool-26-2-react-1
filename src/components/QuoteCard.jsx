export default function QuoteCard({ quote }) {
  return (
    <blockquote>
      {quote.quote}
      <footer>— {quote.author}</footer>
    </blockquote>
  )
}
