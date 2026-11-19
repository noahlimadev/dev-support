import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button";
import { api } from "../../services/api";

interface Ticket {
    id: string
    title: string
    description: string
    status: string
    priority: string
    createdAt: string
}

function Dashboard() {
    const [user, setUser] = useState<{ name: string; email: string} | null>(null)
    const [tickets, setTickets] = useState<Ticket[]>([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    const fetchTickets = async () => {
        try {
            const response = await api.get('/tickets')
            setTickets(response.data)
        } catch (error) {
            console.error('Erro ao buscar chamados', error)
        } finally {
            setLoading(false)
        }
    }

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
        fetchTickets()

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

        <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4">
            <div className="max-w-4xl mx-auto space-y-4 space-y-3">
                
                <div className="space-y-3 bg-slate-950 p-6 rounded-xl border border-slate-800/60">
                    <nav>
                        <p className="text-xl text-indigo-400">Logado como:</p>
                            {user && (
                                <div className="mt-4 p-4 bg-slate-900 rounded shadow">
                                    <p><strong>Logado como:</strong> {user.name}</p>
                                    <p><strong>Email</strong> {user.email}</p>
                                </div>
                            )}
                    </nav>
                </div>
                

                <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl w-fullshadow 2xl space-y-6">
                    <h1 className="text-xl font-bold text-indigo-400">
                        Painel de controle - admin
                    </h1>
                </div>

                <div className="space-y-4">
                    <h2 className="text-lg font-bold text-slate-200">Seus chamados</h2>
                    {loading ? (
                        <p className="text-slate-400">Carregando chamados...</p>
                    ) : tickets.length === 0 ? (
                        <p className="text-slate-500"> Nenhum chamado encontrado</p>
                    ) : (
                        tickets.map((t) => (
                            <div key={t.id} className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-semibold text-sm text-slate-400"> Chamado: {t.title}</h3>
                                    <p className="text-sm text-slate-400">Descrição: {t.description}</p>
                                    <div className="flex gap-2">
                                        <select 
                                            value={t.status}
                                            onChange={async (e) => {
                                                const newStatus = e.target.value;
                                                try {
                                                    await api.patch(`/tickets/${t.id}`, { status: newStatus });
                                                    fetchTickets(); // Recarrega a lista
                                                } catch (err) {
                                                    alert('Erro ao atualizar status');
                                                }
                                            }}
                                            className="bg-slate-950 text-xs text-slate-200 border border-slate-800 rounded px-2 py-1"
                                        >
                                            <option value="OPEN">OPEN</option>
                                            <option value="IN_PROGRESS">IN_PROGRESS</option>
                                            <option value="CLOSED">CLOSED</option>
                                        </select>

                                        <select 
                                            value={t.priority}
                                            onChange={async (e) => {
                                                const newPriority = e.target.value;
                                                try {
                                                    await api.patch(`/tickets/${t.id}`, { priority: newPriority });
                                                    fetchTickets(); // Recarrega a lista
                                                } catch (err) {
                                                    alert('Erro ao atualizar prioridade');
                                                }
                                            }}
                                            className="bg-slate-950 text-xs text-slate-200 border border-slate-800 rounded px-2 py-1"
                                        >
                                            <option value="LOW">LOW</option>
                                            <option value="MEDIUM">MEDIUM</option>
                                            <option value="HIGH">HIGH</option>
                                            <option value="URGENT">URGENT</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <Button
                    onClick={handleLogout}>
                        Sair da conta
                </Button>
            </div>
        </div>
    )
}


export default Dashboard