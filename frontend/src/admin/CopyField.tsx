import { __ } from '@wordpress/i18n'
import { Button, Input, Space, theme } from 'antd'
import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Icon } from '../codenomi-ui/Icon'
import { copyText } from '../shared/copyText'

interface CopyFieldProps {
  /** Names the field for screen readers, e.g. "Server address". */
  label: string
  value: string
}

const COPIED_MS = 2000

/** A read-only value with a Copy button, e.g. an address to paste into another app. */
export default function CopyField({ label, value }: CopyFieldProps) {
  const { token } = theme.useToken()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = window.setTimeout(() => setCopied(false), COPIED_MS)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copy = async () => setCopied(await copyText(value))

  return (
    <Space.Compact className="w-full max-w-2xl">
      <Input
        aria-label={label}
        onFocus={event => event.target.select()}
        readOnly
        style={{ fontFamily: token.fontFamilyCode }}
        value={value}
      />
      <Button icon={<Icon icon={copied ? Check : Copy} />} onClick={() => void copy()}>
        {copied ? __('Copied', 'nomistyle') : __('Copy', 'nomistyle')}
      </Button>
    </Space.Compact>
  )
}
