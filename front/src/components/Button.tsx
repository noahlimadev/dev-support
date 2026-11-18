import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    loading?:boolean;
    children: React.ReactNode
}

export function Button({ loading, children, ...props}: ButtonProps){
    return (
        <button
            {...props}
            disabled={loading || props.disabled}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-indigo-600/20 cursor-pointer disabled:opacity-50 mt-2"
        >
            {loading ? 'Processando...': children}
        </button>
    )
}