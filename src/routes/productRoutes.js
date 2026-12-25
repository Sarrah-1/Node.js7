import { Router } from 'express';
import {
  getProducts, getProductById, createProduct, updateProduct, deleteProduct
} from '../controllers/productController.js';
import { authorize } from '../middleware/auth.js';
import { productValidation, handleValidation } from '../middleware/validators.js';

const router = Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', authorize('ADMIN'), productValidation, handleValidation, createProduct);
router.put('/:id', authorize('ADMIN'), productValidation, handleValidation, updateProduct);
router.delete('/:id', authorize('ADMIN'), deleteProduct);

export default router;
