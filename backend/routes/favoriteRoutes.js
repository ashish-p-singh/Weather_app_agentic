import { Router } from 'express';
import {
  addFavorite,
  deleteFavorite,
  getFavorites
} from '../controllers/favoriteController.js';

const router = Router();

router.get('/', getFavorites);
router.post('/', addFavorite);
router.delete('/:id', deleteFavorite);

export default router;
