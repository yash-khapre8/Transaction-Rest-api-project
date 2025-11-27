import { check, validationResult } from 'express-validator';
export const transactionValidationRules = [
    check('txnId').notEmpty().withMessage('Transaction ID is required'),
    check('accountId').notEmpty().withMessage('Account ID is required'),
    check('type').notEmpty().withMessage('Transaction type is required'),
    check('amount').isFloat({ min: 0 }).withMessage('Amount must be a positive number'),
    check('date').isISO8601().withMessage('Invalid date format'),
    check('status').notEmpty().withMessage('Transaction status is required'),
    check('channel').notEmpty().withMessage('Transaction channel is required'),
    check('remarks').notEmpty().withMessage('Transaction remarks are required'),
    check('tags').isArray({ min: 1 }).withMessage('At least one tag is required'),
    check('address.city').notEmpty().withMessage('City is required'),
    check('address.country').notEmpty().withMessage('Country is required'),
];
export const validateTransaction = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
}
export default transactionValidationRules;