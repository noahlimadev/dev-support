import { Request, Response } from 'express'
import bcypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { PrismaClient } from '../generated/prisma/client.ts'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'
import { registerSchema, loginSchema } from '../schemas/authSchema.ts'
import { error } from 'node:console'

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)

const prisma = new PrismaClient({ adapter});
const JWT_SECRET = process.env.JWT_SECRET

export async function register(req: Request, res: Response){
    try {
        const data = registerSchema.parse(req.body)

        const userExists = await prisma.user.findUnique({ where:{ data.email} })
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