import express from 'express';
import { getAll, getById, filter } from '../controllers/pokemonController.js';

const router = express.Router();

router.get('/', getAll);
router.get('/:id', getById);
router.get('/filtrar', filter);

export default router;
