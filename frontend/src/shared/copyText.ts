/**
 * Copies text to the clipboard. Browsers allow the Clipboard API only on https pages (and localhost),
 * so on other sites it copies through a hidden text field instead.
 *
 * @returns whether the text was copied
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return copyWithTextField(text)
  }
}

function copyWithTextField(text: string): boolean {
  const field = document.createElement('textarea')
  field.value = text
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.opacity = '0'
  document.body.appendChild(field)
  field.select()

  try {
    // The older API still works where the Clipboard API is blocked.
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    field.remove()
  }
}
