import axios from 'axios'

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        'Content-Type':'application/json'
    }
})


api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if(token){
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

export async function apiRequest(endpoint: string, method: 'GET' | 'POST' | 'PATCH' |  'PUT' | 'DELETE', data?: any, token?: string){

    try {
        const response = await api({
            url: endpoint,
            method,
            data,
            headers: token ? { Authorization: `Bearer ${token}`}:undefined
        })

        return response.data

    } catch (error: any) {
        const errorMessage = error.response?.data?.error || error.message 
        throw new Error(errorMessage)
    }
}
