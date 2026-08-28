[![Tests](https://github.com/8exgh/vuejs-directive/actions/workflows/tests.yml/badge.svg)](https://github.com/8exgh/vuejs-directive/actions/workflows/tests.yml)

> GitHub Actions runs the Jest unit suite and Chromium Playwright E2E suite on every push to `main` and every pull request. Click the badge for the latest result.

# v-copy Vue directive demo

A small Vue 3 + TypeScript demonstration of a reusable `v-copy` directive. It copies a string to the clipboard, supports success and error callbacks, dispatches DOM events, reacts to binding updates, and removes its listener when unmounted.

## Screenshots

![Desktop view of the v-copy directive demo](docs/screenshots/v-copy-desktop.png)

<details>
<summary>Mobile view</summary>

![Mobile view of the v-copy directive demo](docs/screenshots/v-copy-mobile.png)

</details>

## Usage

Register the directive once:

```ts
import { createApp } from 'vue'
import { copy } from './directives/copy'

createApp(App).directive('copy', copy).mount('#app')
```

Use a plain string or callbacks where needed:

```vue
<button v-copy="'Hello!'">Copy text</button>

<button v-copy="{ text: email, onSuccess: celebrate, onError: reportError }">
  Copy email
</button>
```

## Development

```sh
npm install
npm run dev
npm test
npm run test:e2e
npm run build
```

The unit tests cover copying, callbacks and events, reactive updates, failures, and cleanup. Playwright verifies the three directive instances against the real browser Clipboard API.
