import { createRouter, createWebHashHistory } from 'vue-router'



const routes = [
    {
        path:'/',
        name:'home',component:()=>import('../Page/Home.vue'),
        children:[]
        
    }
]


const router = createRouter({
    history:createWebHashHistory(),
    routes
})

export default router