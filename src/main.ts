import { createApp } from 'vue'
import App from './App.vue'
import { copy } from './directives/copy'
import './style.css'

createApp(App).directive('copy', copy).mount('#app')
