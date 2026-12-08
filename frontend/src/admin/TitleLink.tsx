import { type ReactNode } from 'react'

interface TitleLinkProps {
  children: ReactNode
  href: string
}

/**
 * The title of a record in a table or list, linked to the record. It has the text color, not the primary
 * color, so a list of titles stays calm; the primary color shows on hover and focus (admin.css).
 */
export default function TitleLink({ children, href }: TitleLinkProps) {
  return (
    <a className="gs-title-link" href={href}>
      {children}
    </a>
  )
}
