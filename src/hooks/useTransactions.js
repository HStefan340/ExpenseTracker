import { useContext } from 'react';
import TransactionsContext from '../context/TransactionsContext.js';

function useTransactions() {
  const context = useContext(TransactionsContext);

  if (context === null) {
    throw new Error('useTransactions must be used inside TransactionsProvider');
  }

  return context;
}

export default useTransactions;