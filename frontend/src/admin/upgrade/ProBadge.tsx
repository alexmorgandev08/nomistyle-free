import { __ } from '@wordpress/i18n'
import { Tag } from 'antd'

/** A small PRO tag: marks a Nomi Style Pro feature in the free plugin. */
export default function ProBadge() {
  return (
    <Tag className="m-0" color="gold" title={__('Available in Nomi Style Pro', 'nomistyle')} variant="filled">
      {__('Pro', 'nomistyle')}
    </Tag>
  )
}
