import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiRequest } from "../services/api";
import { Input } from '../components/Input'
import { Button } from "../components/Button";

function Login(){

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleLogin = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const data = await apiRequest('/auth/login', 'POST', { email, password})
            localStorage.setItem('token', data.token)

            // redirecionar os roles para os devidos paths
            if (data.user.role === 'CLIENT') {
                navigate('/home')
            } 
            
            if(data.user.role === 'ADMIN'){
                navigate('/admin/dashboard')
            } 
        

        } catch (error:any) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl max-w-md shadow-2xl">
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold tracking-tight text-white">
                        Bem-vindo de volta
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">
                        Entre para gerenciar seus chamados
                    </p>
                </div>

                {error && (
                    <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                    <Input
                        label='E-mail'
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

                    <Button loading={loading}>Entrar</Button>
                </form>

                <div className="text-center mt-6">
                    <Link to="/register" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">
                        Não tem uma conta? Cadastre-se
                    </Link>
                </div>

            </div>
        </div>

    )

}

export default Login