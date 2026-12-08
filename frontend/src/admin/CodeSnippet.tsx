import { __ } from '@wordpress/i18n'
import { Button, theme } from 'antd'
import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Icon } from '../codenomi-ui/Icon'
import { copyText } from '../shared/copyText'
import HelpText from './HelpText'

interface CodeSnippetProps {
  /** What the code is, shown above it, e.g. "Terminal" or "JSON". */
  caption: string
  code: string
}

const COPIED_MS = 2000

/** A block of code or a command to paste somewhere else, with a Copy button. Long lines wrap. */
export default function CodeSnippet({ caption, code }: CodeSnippetProps) {
  const { token } = theme.useToken()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = window.setTimeout(() => setCopied(false), COPIED_MS)
    return () => window.clearTimeout(timer)
  }, [copied])

  return (
    <div style={{ border: `1px solid ${token.colorBorderSecondary}`, borderRadius: token.borderRadius, overflow: 'hidden' }}>
      <div
        className="flex items-center justify-between gap-2 py-1 pe-1 ps-3"
        style={{ background: token.colorFillQuaternary, borderBottom: `1px solid ${token.colorBorderSecondary}` }}
      >
        <HelpText>{caption}</HelpText>
        <Button icon={<Icon icon={copied ? Check : Copy} />} onClick={async () => setCopied(await copyText(code))} size="small" type="text">
          {copied ? __('Copied', 'nomistyle') : __('Copy', 'nomistyle')}
        </Button>
      </div>
      <pre
        aria-label={caption}
        className="m-0 p-3"
        style={{
          background: token.colorFillTertiary,
          color: token.colorText,
          fontFamily: token.fontFamilyCode,
          fontSize: token.fontSizeSM,
          lineHeight: 1.6,
          overflowWrap: 'anywhere',
          whiteSpace: 'pre-wrap'
        }}
        tabIndex={0}
      >
        {/* wp-admin gives every <code> a background and padding; the block has its own. */}
        <code style={{ background: 'none', font: 'inherit', margin: 0, padding: 0 }}>{code}</code>
      </pre>
    </div>
  )
}
