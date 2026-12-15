import { useState } from "react";

interface TicketDescriptionProps {
    text: string
    limit?: number
}

export function TicketDescription({ text, limit = 140}: TicketDescriptionProps) {
    const [expanded, setExpanded] = useState(false)

    if(text.length <= limit){
        return <p className="text-sm text-slate-400 wrap-break-word">{text}</p>
    }

    const displayedText = expanded? text: `${text.slice(0, limit).trim()}...`

    return (
        <div className="space-y-1">
            <p className="text-sm text-slate-400 wrap-break-word">{displayedText}</p>
            <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="text-cs font-medium text-indigo-400 hover:text-indigo-300 transition cursor-pointer"
            >
                {expanded ? "Mostrar menos" : "Ler mais"}   
                </button>
        </div>
    )
}