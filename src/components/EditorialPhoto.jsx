export default function EditorialPhoto({ file, alt, className = '', eager = false }) {
  return <img className={`editorial-photo ${className}`} src={`${import.meta.env.BASE_URL}editorial/${file}`} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
}
