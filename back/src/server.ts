import 'dotenv/config'
import express from 'express'
import http from 'http'
import cors from 'cors'
import authRoutes from './routes/authRoutes.js'
import { prisma } from './lib/prisma.js'
import tickerRoutes from './routes/ticketRoutes.js'
import bcrypt from 'bcrypt'
import { Server } from 'socket.io'
import { startUserCleanupJob } from './jobs/cleanupUsers.js'

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/tickets', tickerRoutes)


const httpServer = http.createServer(app)

export const io =  new Server(httpServer, {
    cors: {
        origin: '*', // mudar para o IP do front, em produção
        methods: ['GET','POST','PATCH'],
    },
})

// Pode descomentar caso queira ver os logs
// io.on('connection', (socket) => {
//     console.log(`Cliente conectado no socket: ${socket.id}`)

//     socket.on('disconnect', () => {
//         console.log(`Cliente desconectado: ${socket.id}`)
//     })

// })

async function createDefaultAdmin() {
    try {
        const adminExists = await prisma.user.findFirst({
            where: { role: 'ADMIN'}
        })

        if(!adminExists){
            const adminEmail = process.env.ADMIN_EMAIL
            const adminPassword = process.env.ADMIN_PASSWORD
            const adminName = process.env.ADMIN_NAME

            if(!adminEmail || !adminPassword || !adminName) {
                throw new Error('As variaves de ambiente precisam estar definidas no .env')
            }
            
            const hashedPassword = await bcrypt.hash(adminPassword, 10)

            await prisma.user.create({
                data: {
                    name: adminName,
                    email: adminEmail,
                    password: hashedPassword,
                    role: 'ADMIN',
                }
            })

            console.log(`Admin padrão criado com sucesso ${adminEmail}`)
        }


    } catch (error) {
        console.error('Erro ao criar admin padrão', error)
    }
}

createDefaultAdmin()

const PORT = process.env.PORT

httpServer.listen(PORT, () => {
    startUserCleanupJob()
    console.log(`Servidor rodando na porta ${PORT}`)
})