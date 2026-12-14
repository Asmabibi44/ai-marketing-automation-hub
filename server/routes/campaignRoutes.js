import { Router } from 'express';
import { createBrief, getCampaigns, updateCampaignStatus } from '../controllers/campaignController.js';

const router = Router();
router.get('/', getCampaigns);
router.post('/brief', createBrief);
router.patch('/:campaignId/status', updateCampaignStatus);

export default router;
