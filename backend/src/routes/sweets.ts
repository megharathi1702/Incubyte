import { Router } from 'express';
import * as ctrl from '../controllers/sweets';
import { authenticate, requireAdmin } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, ctrl.listSweets);
router.get('/search', authenticate, ctrl.searchSweets);
router.post('/', authenticate, requireAdmin, ctrl.createSweet);
router.put('/:id', authenticate, requireAdmin, ctrl.updateSweet);
router.delete('/:id', authenticate, requireAdmin, ctrl.deleteSweet);

router.post('/:id/purchase', authenticate, ctrl.purchaseSweet);
router.post('/:id/restock', authenticate, requireAdmin, ctrl.restockSweet);

export default router;
