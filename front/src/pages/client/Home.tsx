import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../../components/Button"
import { api } from "../../services/api"
import { socket } from "../../sockets/socket"
import { TicketDescription } from "../../components/TicketDescription"

// colocar isso num componente
interface Ticket {
    id: string
    title: string
    description: string
    status: string
    createdAt: string
}

function Home(){
    const [user, setUser] = useState<{ name: string; email: string} | null>(null)
    const [tickets, setTickets] = useState<Ticket[]>([])
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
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

        const handleTicketUpdated = (updatedTicket: Ticket) => {
            // console.log('Recebeu ticket: updated no front', updatedTicket)
            setTickets((prevTickets) => 
                prevTickets.map((ticket) =>
                    ticket.id === updatedTicket.id ? {...ticket, ...updatedTicket} : ticket
                )
            )
        }


        loadUserData()
        fetchTickets()


        socket.on('ticket:updated', handleTicketUpdated)

        return () => {
            socket.off('ticket:updated', handleTicketUpdated)
        }


    }, [navigate])


    const handleCreateTicket = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()

        try {
            const response = await api.post('/tickets', {title, description})
            setTitle('')
            setDescription('')

            if (response.data?.id) {
                setTickets((prev) => [response.data, ...prev])
            } else {
                await fetchTickets()
            }
            
        } catch (error) {
            alert('Erro ao criar o chamado')
        }
    }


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
                

                <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl w-full shadow-2xl space-y-6">
                    <h1 className="text-xl font-bold text-indigo-400">
                        Painel de tickets - usuário
                    </h1>
                </div>

                <div className="space-y-6">
                    <form
                        onSubmit={handleCreateTicket}
                        className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-4"
                    >
                        <h2 className="text-lg font-bold text-indigo-400">Abrir novo chamado</h2>
                        <input
                            type="text"
                            placeholder="Titulo do problema"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-slate-100"
                            required
                        />
                        <textarea
                            placeholder="Descreva o problema..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-slate-100"
                            required
                        />
                        <Button type="submit">
                            Criar chamado
                        </Button>
                    </form>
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
                                    <span className="text-xs px-2 py-1 bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 rounded-full">{t.status}</span>
                                </div>
                                <TicketDescription text={t.description} limit={140} />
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

export default Home