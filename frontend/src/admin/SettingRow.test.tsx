import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import SettingRow from './SettingRow'

const HELP = 'Nomi Style styles only these content types.'

afterEach(cleanup)

describe('SettingRow', () => {
  it('shows the help text under the title, not in a tooltip', () => {
    render(
      <SettingRow description={HELP} title="Content types">
        <input aria-label="Posts" type="checkbox" />
      </SettingRow>
    )

    expect(screen.getByRole('heading', { name: 'Content types' })).toBeTruthy()
    expect(screen.getByText(HELP).className).toBe('gs-setting-row__description')
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('has no help text element without a description', () => {
    const { container } = render(
      <SettingRow title="Content types">
        <span />
      </SettingRow>
    )

    expect(container.querySelector('.gs-setting-row__description')).toBeNull()
  })
})
