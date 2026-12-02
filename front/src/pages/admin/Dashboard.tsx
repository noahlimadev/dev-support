import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button";
import { TicketDescription } from "../../components/TicketDescription";
import { api } from "../../services/api";
import { useLanguage } from "../../contexts/LanguageContext";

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
    const { t } = useLanguage()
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
                {t('Loading')}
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
                                    <p><strong>{t('LoggedAs')}</strong> {user.name}</p>
                                    <p><strong>Email</strong> {user.email}</p>
                                </div>
                            )}
                    </nav>
                </div>
                

                <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl w-fullshadow 2xl space-y-6">
                    <h1 className="text-xl font-bold text-indigo-400">
                        {t('TitleAdmin')}
                    </h1>
                </div>

                <div className="space-y-4">
                    <h2 className="text-lg font-bold text-slate-200">{t('YourCalls')}</h2>
                    {loading ? (
                        <p className="text-slate-400">{t('LoadingCalls')}</p>
                    ) : tickets.length === 0 ? (
                        <p className="text-slate-500">{t('NoCallFound')}</p>
                    ) : (
                        tickets.map((ticket) => (
                            <div key={ticket.id} className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
                                    <div className="flex justify-between items-center gap-2">
                                        <h3 className="font-semibold text-sm text-slate-400"> Chamado: {ticket.title}</h3>


                                        <div className="flex items-center gap-2 shrink-0">
                                            <select 
                                                value={ticket.status}
                                                onChange={(e) => handleUpdateTicket(ticket.id, { status: e.target.value})}
                                                className="bg-slate-950 text-xs text-slate-200 border border-slate-800 rounded px-2 py-1"
                                            >
                                                <option value="OPEN">{t('optionOpen')}</option>
                                                <option value="IN_PROGRESS">{t('optionProgress')}</option>
                                                <option value="CLOSED">{t('optionClosed')}</option>
                                            </select>

                                            <select 
                                                value={ticket.priority}
                                                onChange={(e) => handleUpdateTicket(ticket.id, { priority: e.target.value})}
                                                className="bg-slate-950 text-xs text-slate-200 border border-slate-800 rounded px-2 py-1"
                                            >
                                                <option value="LOW">{t('optionLow')}</option>
                                                <option value="MEDIUM">{t('optionMedium')}</option>
                                                <option value="HIGH">{t('optionHigh')}</option>
                                                <option value="URGENT">{t('optionUrgent')}</option>
                                            </select>
                                        </div>
                                    </div>

                                    <TicketDescription text={ticket.description} limit={140} />

                                    {ticket.user && (
                                        <div className="pt-2 border-t border-slate-800/70 text-xs text-slate-400 flex flex-wrap gap-x-3 gap-y-1">
                                            <span>
                                                <strong className="text-slate-300 font-medium">{t('openCall')}</strong> {ticket.user.name}
                                            </span>
                                            <span className="text-slate-500">*</span>
                                            <span>{ticket.user.email}</span>
                                        </div>
                                    )}

                                </div>
                        ))
                    )}
                </div>

                <Button
                    onClick={handleLogout}>
                        {t('ButtonOut')}
                </Button>
            </div>
        </div>
    )
}


export default Dashboard