import { useLanguage } from "../contexts/LanguageContext"

function Warning(){
    
    const { t } = useLanguage()

    return(
        <div className="flex-col gap-10 min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
            <h1 className="text-center mt-6 px-4 py-3 text-2xl">{t('WebWarning')}</h1>
        </div>
    )

}

export default Warning