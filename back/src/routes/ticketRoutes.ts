import { Router } from 'express'
import { createTicket, listTickets, updateTicket } from '../controllers/ticketController.js'
import { verifyAuth } from '../middlewares/authMiddleware.js'

const router = Router()

router.use(verifyAuth)

router.post('/', createTicket)
router.get('/', listTickets)
router.patch('/:id', updateTicket)


export default router