import { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js'
import { io } from '../server.js'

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
            },
            include: {
                user: {
                    select: {
                        name: true,
                        email: true
                    }
                }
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
            orderBy: { createdAt: 'desc'},
            include: {
                user: {
                    select: {
                        name: true,
                        email: true
                    }
                }
            }
        })

        return res.json(tickets)

    } catch (error) {
        return res.status(500).json({ error: 'Erro ao listar os chamados'})
    }
}

// Atualizando chamados
export async function updateTicket(req: Request, res: Response) {
    try {
        const { id } = req.params
        const ticketId = Array.isArray(id) ? id[0] : id
        const { status, priority} = req.body

        if(!ticketId) {
            return res.status(400).json({error: 'Esse id do chamado é obrigatório'})
        }

        // transformar o comando abaixo em uma função de proteção
        const userRole = (req as any).user?.role
        if(userRole !== 'ADMIN'){
            return res.status(403).json({ error: 'Acesso negado'})
        }

        const updatedTicket = await prisma.ticket.update({
            where: { id: ticketId },
            data: {
                ...(status && {status}),
                ...(priority && {priority}),
            },
        })

        // console.log('Emititindo ticket:updated', updatedTicket.id, updatedTicket.status)
        io.emit('ticket:updated', updatedTicket)

        return res.json(updatedTicket)

    } catch (error) {
        console.error('Erro ao atualizar ticket:', error);
        return res.status(500).json({error: 'Erro ao atualizar o chamado'})
    }
}