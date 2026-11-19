import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiRequest } from "../../services/api";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";

function Register(){
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleRegister = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError('')
        
        if(password !== confirmPassword){
            setError('As senhas não conicidem')
            return
        }

        setLoading(true)

        try {
            const data = await apiRequest('/auth/register', 'POST', { name, email, password})
            localStorage.setItem('token', data.token)
            navigate('/login')
        } catch (error: any) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    return(
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl w-full max-w-md shadow-2xl">
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold tracking-tight text-white">
                        Crie sua conta
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">
                        Preencha os dados abaixo para criar começar
                    </p>
                </div>

                {error &&  (
                    <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 text-red/400 text-sm rounded-xl">
                        {error}
                    </div>
                )}

                <form onSubmit={handleRegister} className="space-y-4">
                    <Input
                        label="Nome completo"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Seu nome"
                    />

                    <Input
                        label="E-mail"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="seu@email.com"
                    />

                    <Input 
                        label="Senha"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="senha"
                    />

                    <Input
                        label="Confirmar Senha"
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="confirmar a senha"
                    />

                    <Button loading={loading}>Cadastrar</Button>
                </form>

                <div className="text-center mt-6">
                    <Link to="/login" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">
                        Já tem uma conta? Faça login
                    </Link>
                </div>

            </div>
        </div>
    )

}

export default Register