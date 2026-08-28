import type { Directive, DirectiveBinding } from 'vue'

export interface CopyValue {
  text: string
  onSuccess?: (text: string) => void
  onError?: (error: unknown) => void
}

type CopyBinding = string | CopyValue
type CopyElement = HTMLElement & { __copyHandler__?: () => void }

const resolveValue = (binding: DirectiveBinding<CopyBinding>): CopyValue =>
  typeof binding.value === 'string' ? { text: binding.value } : binding.value

const bind = (element: CopyElement, binding: DirectiveBinding<CopyBinding>) => {
  element.__copyHandler__ = async () => {
    const value = resolveValue(binding)

    try {
      await navigator.clipboard.writeText(value.text)
      value.onSuccess?.(value.text)
      element.dispatchEvent(new CustomEvent('copy-success', { detail: value.text }))
    } catch (error) {
      value.onError?.(error)
      element.dispatchEvent(new CustomEvent('copy-error', { detail: error }))
    }
  }
  element.addEventListener('click', element.__copyHandler__)
}

export const copy: Directive<CopyElement, CopyBinding> = {
  mounted: bind,
  updated(element, binding) {
    if (element.__copyHandler__) element.removeEventListener('click', element.__copyHandler__)
    bind(element, binding)
  },
  beforeUnmount(element) {
    if (element.__copyHandler__) element.removeEventListener('click', element.__copyHandler__)
    delete element.__copyHandler__
  },
}
