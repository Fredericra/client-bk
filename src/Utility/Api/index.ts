import axios from "axios";


const url = import.meta.env.VITE_URL_API as string;


const Api = axios.create({
    baseURL:url
})

Api.interceptors.request.use(
    (config)=>{
        const token = localStorage.getItem('token');
        if(token){
            config.headers.Authorization = `Bear ${token}`
        }
    return config    
    
    }
)


export default Api;