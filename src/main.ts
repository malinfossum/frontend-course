import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

// Pinia plugs in before mount, like a router would.
createApp(App).use(createPinia()).mount('#app')
