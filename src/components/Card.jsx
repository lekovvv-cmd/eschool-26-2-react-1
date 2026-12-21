export default function Card({ title, description, color, children }) {
  return (
    <article className={color}>
      <h3>{title}</h3>
      {description}
      {children}
    </article>
  )
}
