import { Request, Response, NextFunction } from "express";

const lastTicketByUser = new Map<string, number>()
const COOLDOWN_MS = 5000 // 5 segundos

export function ticketCooldown(req: Request, res: Response, next: NextFunction){
    const userId = (req as any).user.userId 

    if(!userId){
        return next()
    }

    const now = Date.now()
    const lastCreated = lastTicketByUser.get(userId)

    if (lastCreated && now - lastCreated < COOLDOWN_MS) {
        const remainingSeconds = Math.ceil((COOLDOWN_MS - (now - lastCreated)) / 1000)
        return res.status(429).json({
        error: 'errTicketCooldown',
        retryAfter: remainingSeconds,
        })
    }

    lastTicketByUser.set(userId, now)
    return next()

}