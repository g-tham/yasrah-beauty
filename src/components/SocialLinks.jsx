import './social-links.css'

const networks = [
  { name: 'Instagram', href: 'https://www.instagram.com/yasrahbeauty?gwpx=b3d3amhtejZ6bjBy', featureLabel: 'Follow on Instagram' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@yasrahbeauty?_r=1&_t=ZS-9C3L80s8mua', featureLabel: 'Find us on TikTok' },
]

function SocialIcon({name}) {
  return name === 'Instagram' ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M14 3h3.2c.3 2.6 1.8 4.2 4.3 4.5v3.2a9.2 9.2 0 0 1-4.3-1.4v7.2a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.3a2.8 2.8 0 1 0 1.8 2.6V3Z"/></svg>
  )
}

export default function SocialLinks({variant='header'}) {
  const featured = variant === 'feature'
  return <div className={`ys-social ys-social--${variant}`} role="group" aria-label="Follow Yasrah Beauty">
    {networks.map(({name,href,featureLabel})=><a key={name} className="ys-social-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={`Yasrah Beauty on ${name} (opens in a new tab)`}><SocialIcon name={name}/><span>{featured ? featureLabel : name}</span></a>)}
  </div>
}
