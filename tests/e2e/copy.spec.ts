import { expect, test } from '@playwright/test'
import { mkdir } from 'node:fs/promises'

test.beforeEach(async ({ context, page }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
})

test('shows multiple reusable copy controls', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Copy that. Seriously.' })).toBeVisible()
  await expect(page.getByRole('button')).toHaveCount(3)
})

test('copies the install command and confirms success', async ({ page }) => {
  await page.getByRole('button', { name: 'Copy command' }).click()
  await expect(page.getByRole('button', { name: 'Copied!' })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('npm install @little-tools/vue-copy')
})

test('each directive instance copies its own value', async ({ page }) => {
  await page.getByRole('button', { name: 'Copy snippet' }).click()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(`<button v-copy="'Hello!'">Copy me</button>`)
  await page.getByRole('button', { name: 'Copy email' }).click()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('hello@snipandsave.dev')
})

test('captures the README screenshots', async ({ page }) => {
  await mkdir('docs/screenshots', { recursive: true })
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.screenshot({ path: 'docs/screenshots/v-copy-desktop.png', fullPage: true })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.screenshot({ path: 'docs/screenshots/v-copy-mobile.png', fullPage: true })
})
