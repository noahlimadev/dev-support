import {Navigate,Outlet} from 'react-router-dom'
import { useEffect, useState } from 'react'
import { api } from '../services/api'

export function AdminRoute(){
    const [isAdmin, setisAdmin] = useState<boolean | null>(null)

    useEffect(() => {
        
        async function checkAdmin() {
            try {
                const response = await api.get('/auth/me')
                if (response.data.role === 'ADMIN') {
                    setisAdmin(true)
                } else {
                    setisAdmin(false)
                }
            } catch (error) {
                setisAdmin(false)
            }
        }
        checkAdmin()

    }, [])

    if(isAdmin === null){
        return <div className='min=-h-screen bg-slate-950 text-slate 400 flex items-center justify-center'>
            Verificando permissões...
        </div>
    }

    return isAdmin ? <Outlet /> : <Navigate to="/client/home" replace/>

}