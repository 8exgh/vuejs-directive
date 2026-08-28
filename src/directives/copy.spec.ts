import { mount } from '@vue/test-utils'
import { defineComponent, nextTick, ref } from 'vue'
import { copy } from './copy'

const writeText = jest.fn<Promise<void>, [string]>()
Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })

const mountCopy = (setup: () => Record<string, unknown>, template: string) =>
  mount(defineComponent({ setup, template }), { global: { directives: { copy } } })

beforeEach(() => {
  writeText.mockReset().mockResolvedValue(undefined)
})

it('copies a string binding when clicked', async () => {
  const wrapper = mountCopy(() => ({ message: 'tiny delight' }), '<button v-copy="message">Copy</button>')
  await wrapper.trigger('click')
  expect(writeText).toHaveBeenCalledWith('tiny delight')
})

it('calls onSuccess and emits a copy-success DOM event', async () => {
  const onSuccess = jest.fn()
  const wrapper = mountCopy(() => ({ value: { text: 'hello', onSuccess } }), '<button v-copy="value">Copy</button>')
  const event = jest.fn()
  wrapper.element.addEventListener('copy-success', event)
  await wrapper.trigger('click')
  await Promise.resolve()
  expect(onSuccess).toHaveBeenCalledWith('hello')
  expect(event).toHaveBeenCalledTimes(1)
})

it('uses the latest reactive binding value after an update', async () => {
  const message = ref('first')
  const wrapper = mountCopy(() => ({ message }), '<button v-copy="message">Copy</button>')
  message.value = 'second'
  await nextTick()
  await wrapper.trigger('click')
  expect(writeText).toHaveBeenCalledTimes(1)
  expect(writeText).toHaveBeenCalledWith('second')
})

it('reports clipboard failures through onError', async () => {
  const error = new Error('permission denied')
  const onError = jest.fn()
  writeText.mockRejectedValueOnce(error)
  const wrapper = mountCopy(() => ({ value: { text: 'secret', onError } }), '<button v-copy="value">Copy</button>')
  await wrapper.trigger('click')
  await Promise.resolve()
  expect(onError).toHaveBeenCalledWith(error)
})

it('removes its click listener before unmounting', async () => {
  const wrapper = mountCopy(() => ({ message: 'gone' }), '<button v-copy="message">Copy</button>')
  const element = wrapper.element
  wrapper.unmount()
  element.click()
  expect(writeText).not.toHaveBeenCalled()
})
