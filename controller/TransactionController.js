import { Transaction } from '../models/TransactionSchema.js';

// Create
export const createTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.create({ ...req.body, userId: req.userId || req.user?.id });
    res.status(201).json(transaction);
  } catch (err) {
    next(err);
  }
};

// Read
export const getTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find();
    res.json(transactions);
  } catch (err) {
    next(err);
  }
};

export const getTransactionById = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }
    res.json(transaction);
  }
  catch (err) {
    next(err);
  }
};
// Update
export const updateTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findByIdAndUpdate(req.params.id, req.body,
       { new: true, runValidators: true });
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }
    res.json(transaction);
  } catch (err) {
    next(err);
  }
};

// Delete
export const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findByIdAndDelete(req.params.id);
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });    
    }
    res.status(204).end();
  }
  catch (err) {
    next(err);
  }       
};

