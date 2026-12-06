import TransactionsContext from './TransactionsContext.js';
import useLocalStorage from '../hooks/useLocalStorage.js';
import transactionsReducer from '../reducers/transactionsReducer.js';
import categories from '../data/categories.json';
import seedTransactions from '../data/seedTransactions.json';

const STORAGE_KEY = 'expense-tracker:transactions';

function isValidTransactionList(value) {
  return (
    Array.isArray(value) &&
    value.every(
      (transaction) =>
        transaction !== null &&
        typeof transaction === 'object' &&
        typeof transaction.id === 'string' &&
        (transaction.type === 'income' || transaction.type === 'expense') &&
        typeof transaction.amount === 'number' &&
        typeof transaction.category === 'string' &&
        typeof transaction.date === 'string' &&
        typeof transaction.description === 'string',
    )
  );
}

function TransactionsProvider({ children }) {
  const [transactions, setTransactions, storageError] = useLocalStorage(
    STORAGE_KEY,
    seedTransactions,
    isValidTransactionList,
  );

  const dispatch = (action) => {
    setTransactions((currentTransactions) =>
      transactionsReducer(currentTransactions, action),
    );
  };

  const addTransaction = (transactionData) => {
    const newTransaction = { ...transactionData, id: crypto.randomUUID() };
    dispatch({ type: 'ADD_TRANSACTION', transaction: newTransaction });
    return newTransaction;
  };

  const updateTransaction = (transaction) => {
    dispatch({ type: 'UPDATE_TRANSACTION', transaction });
  };

  const deleteTransaction = (id) => {
    dispatch({ type: 'DELETE_TRANSACTION', id });
  };

  const value = {
    transactions,
    categories,
    storageError,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  };

  return (
    <TransactionsContext value={value}>
      {children}
    </TransactionsContext>
  );
}

export default TransactionsProvider;