import { Request, Response, NextFunction } from "express";
import jwt from 'jsonwebtoken'

function getJWTSecret(): string {
    const secret = process.env.JWT_SECRET
    if(!secret) {
        throw new Error('Erro critico: JWT_SECRET não esta no .env')
    }
    return secret
}

export function verifyAuth(req: Request, res: Response , next: NextFunction){
    const authHeader = req.headers.authorization

    if(!authHeader){
        return res.status(401).json({ error: 'Token não fornecido'})
    }

    const parts = authHeader.split(' ')
    if(parts.length !==2){
        return res.status(401).json({ error: 'Erro no formato do token'})
    }

    const [scheme, token] = parts
    // abaixo é um regex para verificar se o Bearer vai vir sem problemas
    if(!/^Bearer$/i.test(scheme)) {
        return res.status(401).json({ error: 'Token mal formatado'})
    }

    jwt.verify(token, getJWTSecret(), (err, decoded) => {
        if(err) {
            return res.status(401).json({ error: 'Token inválido ou expirado'})
        }

        // decodifica o token, para 
        (req as any).user = decoded
        return next()
    })
    
}