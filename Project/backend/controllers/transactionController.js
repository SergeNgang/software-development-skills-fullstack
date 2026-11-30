import Transaction from '../models/transactionModel.js';

// @desc    This will Get the users transactions
// @route   GET /api/transactions
// @access  Acces to this is made Private
const getTransactions = async (req, res, next) => {
  try {
    const filter = { user: req.user.id };
    if (req.query.type && req.query.type !== 'all') {
      filter.type = req.query.type;
    }
    const transactions = await Transaction.find(filter).sort({
      createdAt: -1,
    });
    res.status(200).json(transactions);
  } catch (error) {
    next(error);
  }
};

// @desc    This makes Creation of a new transaction posisble
// @route   POST /api/transactions
// @access  Access to this is made Private
const createTransaction = async (req, res, next) => {
  try {
    const { title, amount, type, category } = req.body;

    if (!title || amount === undefined || amount === '') {
      res.status(400);
      throw new Error('Please provide a title and amount');
    }
    const transaction = await Transaction.create({
      user: req.user.id,
      title,
      amount: Number(amount),
      type: type || 'expense',
      category: category || 'General',
    });

    res.status(201).json(transaction);
  } catch (error) {
    next(error);
  }
};

// @desc    This makes Update of a transaction posisble
// @route   PUT /api/transactions/:id
// @access  Access to this is made Private
const updateTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      res.status(404);
      throw new Error('Sorry, Transaction not found');
    }

    if (transaction.user.toString() !== req.user.id) {
      res.status(401);
      throw new Error('Sorry, User not authorized');
    }

    const updated = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
};
// @desc    This makes Deletion of a transaction posisble
// @route   DELETE /api/transactions/:id
// @access  Access to this is made Private
const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      res.status(404);
      throw new Error('Sorry, Transaction not found');
    }
    if (transaction.user.toString() !== req.user.id) {
      res.status(401);
      throw new Error('Sorry, User not authorized');
    }
    await transaction.deleteOne();
    res.status(200).json({ id: req.params.id });
  } catch (error) {
    next(error);
  }
};
export {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
};