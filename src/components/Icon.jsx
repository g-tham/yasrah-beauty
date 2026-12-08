export default function Icon({ name = 'arrow-right', className = '', ...props }) {
  const paths = {
    'arrow-right': 'M3 12h17m-6-6 6 6-6 6',
    'arrow-left': 'M21 12H4m6-6-6 6 6 6',
    'arrow-up': 'M12 21V4m-6 6 6-6 6 6',
    'chevron-down': 'm6 9 6 6 6-6',
    close: 'm5 5 14 14M19 5 5 19',
    check: 'm5 12 4 4L19 6',
  }
  return <svg aria-hidden="true" focusable="false" className={`site-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...props}><path d={paths[name] || paths['arrow-right']} /></svg>
}
