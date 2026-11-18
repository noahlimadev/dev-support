import { Router } from 'express'
import { createTicket, listTickets } from '../controllers/ticketController.js'
import { verifyAuth } from '../middlewares/authMiddleware.js'

const router = Router()

router.use(verifyAuth)

router.post('/', createTicket)
router.get('/', listTickets)


export default router