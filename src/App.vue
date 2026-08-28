<script setup lang="ts">
import { ref } from 'vue'
import CopyIcon from './components/CopyIcon.vue'

const npmCommand = 'npm install @little-tools/vue-copy'
const snippet = `<button v-copy="'Hello!'">Copy me</button>`
const email = 'hello@snipandsave.dev'
const copied = ref<string | null>(null)
let resetTimer: ReturnType<typeof setTimeout> | undefined

const celebrate = (id: string) => {
  copied.value = id
  window.clearTimeout(resetTimer)
  resetTimer = window.setTimeout(() => (copied.value = null), 1800)
}
</script>

<template>
  <main>
    <nav>
      <a class="brand" href="#" aria-label="Snip and Save home">
        <span class="brand-mark"><CopyIcon /></span>
        <span>snip<span>&amp;</span>save</span>
      </a>
      <a class="github-link" href="https://github.com" aria-label="View project on GitHub">GitHub ↗</a>
    </nav>

    <section class="hero">
      <p class="eyebrow">A TINY VUE 3 DIRECTIVE</p>
      <h1>Copy that.<br /><em>Seriously.</em></h1>
      <p class="intro">A delightfully small, fully typed <code>v-copy</code> directive for putting anything on the clipboard.</p>
    </section>

    <section class="playground" aria-labelledby="try-heading">
      <div class="section-heading">
        <div><span>01</span><h2 id="try-heading">Try it out</h2></div>
        <p>Go on, click one.</p>
      </div>

      <div class="copy-grid">
        <article class="copy-card mint">
          <span class="label">INSTALL</span>
          <code>{{ npmCommand }}</code>
          <button v-copy="{ text: npmCommand, onSuccess: () => celebrate('npm') }" :class="{ copied: copied === 'npm' }">
            <CopyIcon /><span>{{ copied === 'npm' ? 'Copied!' : 'Copy command' }}</span>
          </button>
        </article>

        <article class="copy-card lilac">
          <span class="label">MARKUP</span>
          <code>{{ snippet }}</code>
          <button v-copy="{ text: snippet, onSuccess: () => celebrate('code') }" :class="{ copied: copied === 'code' }">
            <CopyIcon /><span>{{ copied === 'code' ? 'Copied!' : 'Copy snippet' }}</span>
          </button>
        </article>

        <article class="copy-card peach">
          <span class="label">SAY HELLO</span>
          <p>{{ email }}</p>
          <button v-copy="{ text: email, onSuccess: () => celebrate('email') }" :class="{ copied: copied === 'email' }">
            <CopyIcon /><span>{{ copied === 'email' ? 'Copied!' : 'Copy email' }}</span>
          </button>
        </article>
      </div>
    </section>

    <section class="how">
      <div class="section-heading"><div><span>02</span><h2>How it works</h2></div></div>
      <div class="steps">
        <div><b>1</b><h3>Register it</h3><p>Add the directive once when you create your Vue app.</p></div>
        <div><b>2</b><h3>Bind your text</h3><p>Pass a string or an object with success and error callbacks.</p></div>
        <div><b>3</b><h3>Click &amp; copy</h3><p>It handles the Clipboard API and cleans up after itself.</p></div>
      </div>
    </section>
  </main>
  <footer><span>Made with a little click.</span><span>Vue 3 · TypeScript · Clipboard API</span></footer>
</template>
