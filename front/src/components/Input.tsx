import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement>{
    label: string
}

export function Input({ label, ...props }: InputProps){
    return (
        <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                {label}
            </label>
            <input
                {...props}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-600"
            />       
        </div>
    )
}