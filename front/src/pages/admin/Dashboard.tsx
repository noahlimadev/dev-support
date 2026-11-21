import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button";
import { TicketDescription } from "../../components/TicketDescription";
import { api } from "../../services/api";

interface Ticket {
    id: string
    title: string
    description: string
    status: string
    priority: string
    createdAt: string
    user?: {
        name: string,
        email: string
    }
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

    const handleUpdateTicket = async (
        ticketId: string,
        updates: { status?: string; priority?: string}
    ) => {
        try {
            const response = await api.patch(`/tickets/${ticketId}`, updates)
            const updatedTicket = response.data

            setTickets((prevTickets) => 
                prevTickets.map((ticket) => 
                    ticket.id === ticketId ? { ...ticket, ...updatedTicket} : ticket
        )
    )

        } catch (error) {
            alert('Erro ao atualizar o chamado')        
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
                                    <div className="flex justify-between items-center gap-2">
                                        <h3 className="font-semibold text-sm text-slate-400"> Chamado: {t.title}</h3>


                                        <div className="flex items-center gap-2 shrink-0">
                                            <select 
                                                value={t.status}
                                                onChange={(e) => handleUpdateTicket(t.id, { status: e.target.value})}
                                                className="bg-slate-950 text-xs text-slate-200 border border-slate-800 rounded px-2 py-1"
                                            >
                                                <option value="OPEN">ABERTO</option>
                                                <option value="IN_PROGRESS">EM ANDAMENTO</option>
                                                <option value="CLOSED">FECHADO</option>
                                            </select>

                                            <select 
                                                value={t.priority}
                                                onChange={(e) => handleUpdateTicket(t.id, { priority: e.target.value})}
                                                className="bg-slate-950 text-xs text-slate-200 border border-slate-800 rounded px-2 py-1"
                                            >
                                                <option value="LOW">BAIXO</option>
                                                <option value="MEDIUM">MÉDIO</option>
                                                <option value="HIGH">ALTO</option>
                                                <option value="URGENT">URGENTE</option>
                                            </select>
                                        </div>
                                    </div>

                                    <TicketDescription text={t.description} limit={140} />

                                    {t.user && (
                                        <div className="pt-2 border-t border-slate-800/70 text-xs text-slate-400 flex flex-wrap gap-x-3 gap-y-1">
                                            <span>
                                                <strong className="text-slate-300 font-medium">Aberto por:</strong> {t.user.name}
                                            </span>
                                            <span className="text-slate-500">*</span>
                                            <span>{t.user.email}</span>
                                        </div>
                                    )}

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