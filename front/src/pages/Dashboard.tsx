import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../services/api"

function Dashboard(){
    const [user, setUser] = useState<{ name: string; email: string} | null>(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token){
            navigate('/login')
            return
        }

        async function loadUserData(){
            try {
                const response = await api.get('/auth/me')
                setUser(response.data)
            } catch (error) {
                console.error('Erro ao carregar usuário', error)
                localStorage.removeItem('token')
                navigate('/login')
            } finally {
                setLoading(false)
            }
        }


        loadUserData()

    }, [navigate])

    // deslogar né?
    const handleLogout = () => {
        localStorage.removeItem('token')
        navigate('/login')
    }

    if(loading) {
        return (
            <div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center">
                Carregando
            </div>
        )
    }

    return(

        <div className="min-h-screen big-slate-950 text-slate-100 flex items-center justify-center p4">
            <div className="bg-slate-900 border border-slate-800 p-8 rodunded-2xl w-full max-w-md shadow 2xl space-y-6">
                <h1 className="text-xl font-bold text-indigo-400">
                    Painel de controle
                </h1>
            </div>

            <div className="space-y-3 bg-slate-950 pg-4 rounded-xl border border-slate-800/60">
                <p className="text-sm text-slate-400">Logado como:</p>
                {user && (
                    <div className="mt-4 p-4 bg-white rounded shadow">
                        <p><strong>Logado como:</strong> {user.name}</p>
                        <p><strong>Email</strong> {user.email}</p>
                    </div>
                )}
            </div>

            <button
                onClick={handleLogout}
                className="w-full bg-red-600/10 hover:bg-red-600/20 text-red-400 border border-red-500/20 font-medium py-2.5 rounded-xl transition-all duration-200 cursor-pointer">
                    Sair da conta
            </button>

        </div>

    )

}

export default Dashboard