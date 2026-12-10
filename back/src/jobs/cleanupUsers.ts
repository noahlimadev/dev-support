import cron from 'node-cron'
import { prisma } from '../lib/prisma.js'

const RETENTION_DAYS = Number(process.env.ACCOUNT_RETENTION_DAYS)

export function startUserCleanupJob(){

    cron.schedule('0 3 * * *', async () => {
        try {
            const cutoffDate = new Date()
            cutoffDate.setDate(cutoffDate.getDate() - RETENTION_DAYS)

            const result = await prisma.user.deleteMany({
                where: {
                    role: 'CLIENT',
                    createAt: {
                        lt: cutoffDate
                    }
                }
            })


            if(result.count > 0){
                console.log(
                    `[Cleanup] ${result.count} conta(s) de cliente com mais de ${RETENTION_DAYS} dias removida(s)`
                )
            }

        } catch (error) {
            console.error('[Cleanup] Erro ao remover as contas antigas:', error)
        }
    })

    console.log(
        `[Cleanup] Agendamento ativo: contas de cliente expiram após ${RETENTION_DAYS} dias`
    )

}