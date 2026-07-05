import { Router } from 'express';
import {
  clearHistory,
  deleteHistoryItem,
  getHistory,
  saveHistory
} from '../controllers/historyController.js';

const router = Router();

router.get('/', getHistory);
router.post('/', saveHistory);
router.delete('/:id', deleteHistoryItem);
router.delete('/', clearHistory);

export default router;
