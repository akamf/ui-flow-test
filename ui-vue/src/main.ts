import { createApp } from 'vue';
import { createPinia } from 'pinia';
import './style.css';
import App from './App.vue';

import { applyTokens } from './lib/applyTokens';
applyTokens();

createApp(App).mount('#app')
