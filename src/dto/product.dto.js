import { body } from 'express-validator';

export const productDTO = [
    body('name').notEmpty().withMessage('Product name is required'),
    body('slug').notEmpty().withMessage('Product slug is required'),
    body('quantity').isInt({ min: 0 }).withMessage('Quantity must be a non-negative integer'),
];