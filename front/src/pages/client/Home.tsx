import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../../components/Button"
import { api } from "../../services/api"
import { socket } from "../../sockets/socket"
import { TicketDescription } from "../../components/TicketDescription"
import { useLanguage } from "../../contexts/LanguageContext"
import { getStatusLabel } from "../../i18n/ticketLabels"

interface Ticket {
    id: string
    title: string
    description: string
    status: string
    createdAt: string
}

function Home(){

    const { t } = useLanguage()
    const [user, setUser] = useState<{ name: string; email: string} | null>(null)
    const [tickets, setTickets] = useState<Ticket[]>([])
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [loading, setLoading] = useState(true)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [cooldown, setCooldown] = useState(0)
    const navigate = useNavigate()

    const fetchTickets = async () => {
        try {
            const response = await api.get('/tickets')
            setTickets(response.data)
        } catch (error) {
            console.error(t('errorTickets'))
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {

        if(cooldown <= 0) return

        const timer = setInterval(() => {
            setCooldown((prev) => prev -1)
        }, 1000)

        return () => clearInterval(timer)

    }, [cooldown])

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
                console.error(t('errorLoadUser'))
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

        if(isSubmitting || cooldown > 0) return

        setIsSubmitting(true)

        try {
            const response = await api.post('/tickets', {title, description})
            setTitle('')
            setDescription('')
            setCooldown(5)

            if (response.data?.id) {
                setTickets((prev) => [response.data, ...prev])
            } else {
                await fetchTickets()
            }

        } catch (error) {
            alert(t('errorCreateTicket'))
        } finally {
            setIsSubmitting(false)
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
                {t('Loading')}
            </div>
        )
    }

    return(

        <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4">
            <div className="max-w-4xl mx-auto space-y-4">

                <div className="space-y-3 bg-slate-950 p-6 rounded-xl border border-slate-800/60">
                    <nav>
                        <p className="text-xl text-indigo-400">{t('LoggedAs')}</p>
                            {user && (
                                <div className="mt-4 p-4 bg-slate-900 rounded shadow">
                                    <p><strong>{t('LoggedAs')}</strong> {user.name}</p>
                                    <p><strong>Email</strong> {user.email}</p>
                                </div>
                            )}
                    </nav>
                </div>

                <div className="mt-6 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
                            <div className="text-center font-bold">{t('WarningTitle')}</div>
                            <div className="text-center">{t('WarningAccount')}</div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl w-full shadow-2xl space-y-6">
                    <h1 className="text-xl font-bold text-indigo-400">
                        {t('TitleTickets')}
                    </h1>
                </div>

                <div className="space-y-6">
                    <form
                        onSubmit={handleCreateTicket}
                        className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-4"
                    >
                        <h2 className="text-lg font-bold text-indigo-400">{t('NewCall')}</h2>
                        <input
                            type="text"
                            placeholder={t('TitleProblemPlaceholder')}
                            value={title}
                            maxLength={150}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-slate-100"
                            required
                        />
                        <textarea
                            placeholder={t('DescriptionProblemPlaceholder')}
                            value={description}
                            maxLength={1000}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-slate-100"
                            required
                        />
                        <span className="text-xs text-zinc-400 text-right block">
                            {description.length}/1000
                        </span>
                        <Button type="submit"  disabled={isSubmitting || cooldown > 0} className="disabled:opacity-50 disabled:cursor-not-allowed">
                            {cooldown > 0 
                                ? `${t('waitCooldown')} (${cooldown}s)`
                                : isSubmitting
                                ? t('SendingTicket')
                                : t('CreateCAll')
                            }
                        </Button>
                    </form>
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
                                <div className="flex justify-between items-center">
                                    <h3 className="font-semibold text-sm text-slate-400"> {t('MapChamado')} {ticket.title}</h3>
                              <span className="text-xs px-2 py-1 bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 rounded-full">{getStatusLabel(ticket.status, t)}</span>
                                </div>
                                <TicketDescription text={ticket.description} limit={140} />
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

export default Home
