import { Router } from 'express';
import { fetchWeather } from '../controllers/weatherController.js';

const router = Router();

router.get('/', fetchWeather);

export default router;
