import { useState } from 'react'

type CopiedValue = string | null

type CopyFn = (text: string) => Promise<boolean>

type ReturnType = {
  copy: CopyFn
  copiedText: CopiedValue
}

export function useCopyToClipboard(): ReturnType {
  const [copiedText, setCopiedText] = useState<CopiedValue>(null)

  const copy: CopyFn = async text => {
    if (!navigator?.clipboard) {
      console.log('Clipboard not supported')

      return false
    }

    try {
      await navigator.clipboard.writeText(text)
      setCopiedText(text)

      return true
    } catch (error) {
      console.log('Copy failed', error)
      setCopiedText(null)

      return false
    }
  }

  return { copiedText, copy }
}
