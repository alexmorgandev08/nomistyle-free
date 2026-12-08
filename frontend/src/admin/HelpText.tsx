import { theme, Typography } from 'antd'
import { type ReactNode } from 'react'

interface HelpTextProps {
  children: ReactNode
  className?: string
  /** Secondary for help text and captions, danger for a problem to fix. */
  type?: 'danger' | 'secondary'
}

/** Help text and captions: 12px in the secondary color (Codenomi design system typography). */
export default function HelpText({ children, className, type = 'secondary' }: HelpTextProps) {
  const { token } = theme.useToken()

  return (
    <Typography.Text className={className} style={{ fontSize: token.fontSizeSM }} type={type}>
      {children}
    </Typography.Text>
  )
}
