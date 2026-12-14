import { Router } from 'express';
import { createLead, getLeads, markReplied } from '../controllers/leadController.js';

const router = Router();
router.get('/', getLeads);
router.post('/', createLead);
router.patch('/:leadId/replied', markReplied);

export default router;
