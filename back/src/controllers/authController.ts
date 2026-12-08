import { Request, Response } from 'express'
import bcypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { prisma } from '../lib/prisma.js'
import { registerSchema, loginSchema } from '../schemas/authSchema.js'
import { verifyTurnstileToken } from '../middlewares/verifyTurnstile.js'

function getJWTSecret(): string {
    const secret = process.env.JWT_SECRET
    if(!secret) {
        throw new Error('Erro critico: JWT_SECRET não esta no .env')
    }
    return secret
}

export async function register(req: Request, res: Response){
    try {
        const { captchaToken, ...data } = registerSchema.parse(req.body)

        const isHuman = await verifyTurnstileToken(captchaToken, req.ip)
        if(!isHuman) {
            return res.status(403).json({ error: 'Falha na verificação CAPTCHA'})
        }

        const userExists = await prisma.user.findFirst({ where: { email: data.email} })
        if (userExists) {
            return res.status(400).json({ error: 'Email já cadastrado'})
        }

        const senhaCripto = await bcypt.hash(data.password, 10)

        const user = await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: senhaCripto,
                role: 'CLIENT'
            }
        })

        return res.status(201).json({
            message: 'Usuario cadastrado com sucesso!',
            user: { id: user.id, name: user.name, email: user.email, role: user.role},
        })

    } catch (error: any) {
        if(error.errors){
            return res.status(400).json({ error: error.errors});
        }
        return res.status(500).json({ error: 'Erro interno no servidor'})
    }
}

export async function login(req: Request, res: Response) {
    try {
        const { captchaToken, ...data } = loginSchema.parse(req.body)

        const isHuman = await verifyTurnstileToken(captchaToken, req.ip)
        if(!isHuman) {
            return res.status(403).json({ error: 'Falha na verificação CAPTCHA'})
        }

        const user = await prisma.user.findFirst({ where: { email: data.email } })
        if(!user){
            return res.status(401).json({ error: 'Credenciais inválidas'})
        }

        const senhaValida = await bcypt.compare(data.password, user.password)
        if(!senhaValida){
            return res.status(401).json({ error: 'Credenciais inválidas'})
        }

        const token = jwt.sign({
            userId: user.id,
            role: user.role
        }, getJWTSecret(), {
            expiresIn: '7d',
        })

        return res.json({
            message: 'Login realizado com sucesso',
            token,
            user: { id: user.id, name: user.name, email: user.email, role: user.role}
        })

    } catch (error: any) {
        if (error.errors){
            return res.status(400).json({ error: error.errors})
        }
        return res.status(500).json({ erro: 'Erro interno no servidor'})
    }
}

export async function getMe(req: Request, res: Response) {
    try {
        const userId = (req as any).user.userId

        const user = await prisma.user.findUnique({
            where: { id: userId},
            select: { id: true, name: true, email: true, role: true, createAt: true}
        })

        if(!user){
            return res.status(404).json({ error: 'Usuário não encontrado'})
        }

        return res.json(user)

    } catch (error) {
        return res.status(500).json({ error: 'Erro interno no servidor'})
    }
}