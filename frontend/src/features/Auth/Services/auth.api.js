import axios from "axios"
import {url} from "../../../config/api"

const api=axios.create({
    baseURL: url,
    withCredentials:true
})


export async function register({username,email,password}) {
    try {
        const response = api.post('/api/auth/register', { username, email, password }, { withCredentials: true })

        return response.data
    } catch (e) {
        console.log(e)
    }
}
export async function login({email,password}) {
    try {
        const response = await api.post('/api/auth/login', {email, password },{ withCredentials: true })
        console.log(response)
        return response.data
    } catch (e) {
        console.log(e)
    }
}

export async function logout() {
    try {
        const response = await api.post('/api/auth/logout', { withCredentials: true })

        return response.data
    } catch (e) {
        console.log(e)
    }
}

export async function getme(){
    try{
      const response = await api.get('/api/auth/get-me', { withCredentials:  true })
     
      return response.data
    }catch(e){
        console.log(e)
    }
}