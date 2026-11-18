import { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js'

// criando chamado
export async function createTicket(req: Request, res: Response) {
    try {
        const { title, description } = req.body
        // User id pego no token
        const userId = (req as any).user.userId 

        if(!title || !description){
            return res.status(400).json({ error: 'Título e descrição são obrigatórios'})
        }

        const ticket = await prisma.ticket.create({
            data: {
                title,
                description,
                userId
            }
        })

        return res.status(201).json(ticket)

    } catch (error) {
        return res.status(500).json({ error: 'Erro ao criar o chamado'})
    }
}

// Listar chamados
export async function listTickets(req: Request, res: Response) {
    try {
        const userId = (req as any).user.userId
        const userRole = (req as any).user.role

        const whereCondition = userRole === 'ADMIN' ? {} : {userId}

        const tickets = await prisma.ticket.findMany({
            where: whereCondition,
            orderBy: { createdAt: 'desc'}
        })

        return res.json(tickets)

    } catch (error) {
        return res.status(500).json({ error: 'Erro ao listar os chamados'})
    }
}