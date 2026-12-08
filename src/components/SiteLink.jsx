import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon'

const services = {
  '/services/bridal': 'Bridal Hair & Makeup',
  '/services/non-bridal': 'Non-Bridal Hair & Makeup',
  '/services/clinical': 'Clinical Esthetics',
  '/services/destination': 'Destination Bridal',
  '/services/south-asian-bridal': 'South Asian Bridal',
}

export default function SiteLink({ to = '/', children, className = '', onClick, arrow, ...props }) {
  const { pathname } = useLocation()
  const destination = to === '/inquire' && services[pathname]
    ? `/inquire?service=${encodeURIComponent(services[pathname])}`
    : to
  const showArrow = arrow ?? /(^|\s)(editorial-link(?:-light)?|btn-dark|btn-light|btn-outline|floating-inquire)(\s|$)/.test(className)
  return (
    <Link to={destination} className={className} onClick={onClick} {...props}>
      {children}{showArrow && <Icon className="link-arrow" />}
    </Link>
  )
}
