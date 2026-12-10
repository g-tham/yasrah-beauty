import { Link, useLocation } from 'react-router-dom'

const services = {
  '/services/bridal': 'Bridal Hair & Makeup',
  '/services/non-bridal': 'Non-Bridal Hair & Makeup',
  '/services/clinical': 'Clinical Esthetics',
  '/services/destination': 'Destination Bridal',
  '/services/south-asian-bridal': 'South Asian Bridal',
}

export default function SiteLink({ to = '/', children, className = '', onClick, ...props }) {
  const { pathname } = useLocation()
  const destination = to === '/inquire' && services[pathname]
    ? `/inquire?service=${encodeURIComponent(services[pathname])}`
    : to
  return (
    <Link to={destination} className={className} onClick={onClick} {...props}>
      {children}
    </Link>
  )
}
