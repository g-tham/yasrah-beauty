/**
 * A shared, accessible list treatment: simple ruled rows for detailed items,
 * and responsive columns for short terms. No decorative bullet glyphs.
 */
export default function EditorialList({ items, variant = 'rows', className = '', ...props }) {
  return (
    <ul className={`editorial-list editorial-list--${variant} ${className}`} role="list" {...props}>
      {items.map((item, index) => <li key={index}>{item}</li>)}
    </ul>
  )
}
