import { Facebook, Instagram, Linkedin } from 'lucide-react'

// Replace these with the clinic's real profile links
const links = [
  { label: 'Facebook', url: 'https://www.facebook.com', Icon: Facebook },
  { label: 'Instagram', url: 'https://www.instagram.com', Icon: Instagram },
  { label: 'LinkedIn', url: 'https://www.linkedin.com', Icon: Linkedin },
]

export default function SocialLinks() {
  return (
    <div className="socials">
      {links.map(({ label, url, Icon }) => (
        <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label}><Icon /></a>
      ))}
    </div>
  )
}
