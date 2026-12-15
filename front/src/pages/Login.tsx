import React, { useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiRequest } from "../services/api";
import { Input } from '../components/Input'
import { Button } from "../components/Button";
import { useLanguage } from "../contexts/LanguageContext";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";

function Login(){

    const { t } = useLanguage()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [captchaToken, setCaptchaToken ] = useState<string | null>(null)
    const turnstileRef = useRef<TurnstileInstance | undefined>(undefined)
    const navigate = useNavigate()

    const handleLogin = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        if (!captchaToken) {
          alert(t('errorCaptchaRequired'))
          return
          }

        try {
            const data = await apiRequest('/auth/login', 'POST', { email, password, captchaToken})
            localStorage.setItem('token', data.token)

            // redirecionar os roles para os devidos paths
            if (data.user.role === 'CLIENT') {
                navigate('/home')
            }

            if(data.user.role === 'ADMIN'){
                navigate('/admin/dashboard')
            }


        } catch (error:any) {
            setError(t("errorGeneric"))
            setCaptchaToken(null)
            turnstileRef.current?.reset()
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex-col gap-10 min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">

            <div className="text-center mt-6 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
                            <div className="text-center font-bold">{t('WarningTitle')}</div>
                            <div className="text-center">{t('WarningAccount')}</div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl max-w-md shadow-2xl">


                {/*  Alterar os idiomas manualmente */}
                {/* <div className="flex justify-end gap-1">
                    <button
                        type="button"
                        onClick={() => setLocale('pt')}
                        className={`px-2 py-1 text-xs rounded cursor-pointer ${
                            locale == 'pt'
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                    >
                        {t('switchToPt')}
                    </button>
                    <button
                        type="button"
                        onClick={() => setLocale('en')}
                        className={`px-2 py-1 text-cs rounded cursor-pointer ${
                            locale == 'en'
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-800 text-slate-400 hover: text-slate-200'
                        }`}
                    >
                        {t('switchToEn')}
                    </button>
                </div> */}

                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold tracking-tight text-white">
                        {t('loginTitle')}
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">
                        {t('loginSubtitle')}
                    </p>
                </div>

                {error && (
                    <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl">
                        {t('errorGeneric')}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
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

                    <div className="my-4 flex justify-center">
                      <Turnstile
                            ref={turnstileRef}
                            siteKey={import.meta.env.TURNSTILE_SITE_KEY}
                            onSuccess={(token) => setCaptchaToken(token)}
                            onExpire={() => setCaptchaToken(null)}
                            onError={() => setCaptchaToken(null)}
                            options={{theme: 'dark'}}
                      />
                    </div>

                    <Button loading={loading} disabled={!captchaToken}>{t('submitButton')}</Button>
                </form>

                <div className="text-center mt-6">
                    <Link to="/register" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">
                    {t('goToRegister')}
                    </Link>
                </div>

            </div>


            <div className="block text-center text-gray-500">
                <div>{t('WarningProject')}</div>
                <div>
                    <a
                        href="https://github.com/noahlimadev/dev-support"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="no-underline font-semibold hover:text-amber-100"
                    >
                        {t('WarningProjectLink')}
                    </a>
                </div>
            </div>

        </div>

    )

}

export default Login
