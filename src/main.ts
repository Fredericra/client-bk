import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './Route'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'


const vueApp = createApp(App)
vueApp
.use(router)
.use(PrimeVue,{
    theme:{
        preset:Aura
    }
})

vueApp.mount('#app')
