import { useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiRequest } from "../../services/api";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import { useLanguage } from "../../contexts/LanguageContext";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";

function Register(){

    const { t } = useLanguage()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [captchaToken, setCaptchaToken ] = useState<string | null>(null)
    const turnstileRef = useRef<TurnstileInstance | undefined>(undefined)
    const navigate = useNavigate()

    const handleRegister = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError('')

        if (!captchaToken) {
            alert(t('errorCaptchaRequired'))
            return
        }

        if(password !== confirmPassword){
            setError('As senhas não conicidem')
            return
        }

        setLoading(true)

        try {
            const data = await apiRequest('/auth/register', 'POST', { name, email, password, captchaToken})
            localStorage.setItem('token', data.token)
            navigate('/login')
        } catch (error: any) {
            setError(t('errorGeneric'))
            setCaptchaToken(null)
            turnstileRef.current?.reset()
        } finally {
            setLoading(false)
        }
    }

    return(
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl w-full max-w-md shadow-2xl">
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold tracking-tight text-white">
                        {t('registerTitle')}
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">
                        {t('registerSubtitle')}
                    </p>
                </div>

                {error &&  (
                    <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl">
                        {t('errorGeneric')}
                    </div>
                )}

                <form onSubmit={handleRegister} className="space-y-4">
                    <Input
                        label={t('nomeLabel')}
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('nomePlaceholder')}
                    />

                    <Input
                        label={t('emailLabel')}
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t('emailPlaceholder')}
                    />

                    <Input
                        label={t('passwordLabel')}
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={t('passwordPlaceholder')}
                    />

                    <Input
                        label={t('confirmaSenha')}
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder={t('confirmaSenha')}
                    />

                    <div className="my-4 flex justify-center">
                        <Turnstile
                            ref={turnstileRef}
                            siteKey={import.meta.env.TURNSTILE_SITE_KEY}
                            onSuccess={(token) => setCaptchaToken(token)}
                            onExpire={() => setCaptchaToken(null)}
                            onError={() => setCaptchaToken(null)}
                            options={{ theme: 'dark' }}
                        />
                    </div>

                    <Button loading={loading} disabled={!captchaToken} >{t('submitCadastro')}</Button>
                </form>

                <div className="text-center mt-6">
                    <Link to="/login" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">
                        {t('goToLogin')}
                    </Link>
                </div>

            </div>
        </div>
    )

}

export default Register
