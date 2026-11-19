import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { api } from '../services/api'

export function PublicRoute() {
    const [redirectPath, setRedirectPath ] = useState<string | null>(null)
    const [checking, setChecking] = useState(true)

    useEffect(() => {

        const token = localStorage.getItem('token')

        if (!token){
            setChecking(false)
            return
        }

        async function verifySession() {
            try {
                const response = await api.get('/auth/me')
                const role = response.data.role

                if(role === 'ADMIN'){
                    setRedirectPath('/admin/dashboard')
                } else {
                    setRedirectPath('/home')
                }

            } catch (error) {
                localStorage.removeItem('token')
            } finally {
                setChecking(false)
            }
        }
        
        verifySession()

    }, [])
    
    if(checking) {
        return (
            <div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center">
                Carregando sessão...
            </div>
        )
    }

    if(redirectPath) {
        return <Navigate to={redirectPath} replace/ >
    }

    return < Outlet />

}
